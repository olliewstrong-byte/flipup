// Play the hand, one hand from deal to showdown. First the setting (the game, your seat and cards, who is in the hand
// and how they play), then the hand plays itself out on the table, move by move, and stops each time it's your turn:
// you pick a move from the choices you really had, and the coach's reasoning comes up with the move made in the
// hand. Whatever you picked, the hand carries on the way it was played. At the end: the cards, who won, the hand's
// title and lesson, how many of your decisions were good, and every street's reasoning again, street by street.
// Every hand is offered, short ones too: a hand asks you at each of your real decisions (`HANDS` in src/train/hands).
import { useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { haptic } from '@/components/haptics';
import { Icon } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { SwapIcon } from '@/components/swap';
import { playSound } from '@/components/table/sounds';
import { ThemedText } from '@/components/themed-text';
import { EASE_OUT, enter, exit, popIn } from '@/motion/presets';
import { useReduceMotion } from '@/motion/use-reduce-motion';
import { brand, motion, radius, ROUNDED, spacing } from '@/theme';
import {
  cardsOf,
  chips,
  gameLine,
  goodVerdict,
  inBlinds,
  playHand,
  SEAT_NAME,
  seatWords,
  verdict,
  type Choice,
  type HandEvent,
  type PlayedHand,
  type PlayHand,
  type Pos,
  type Street,
  type Verdict,
} from '@train/hands/play';

import { HandTable } from './hand-table';

const NUM = { fontVariant: ['tabular-nums' as const] };

type Phase = 'intro' | 'playing' | 'decide' | 'feedback' | 'end';

const STREET_NAME: Record<Street, string> = { preflop: 'Preflop', flop: 'Flop', turn: 'Turn', river: 'River' };

/** How long each kind of event stays on screen before the next one, so it can be read. */
function readMs(e: HandEvent | undefined, fast: boolean): number {
  if (!e) return 300;
  switch (e.kind) {
    case 'post':
      return 40;
    case 'deal':
      return 650;
    case 'act':
      return e.auto ? (fast ? 90 : 160) : e.move.kind === 'fold' || e.move.kind === 'check' ? 650 : 900;
    case 'collect':
      return 550;
    case 'board':
      return 1000;
    case 'show':
      return 1300;
    case 'win':
      return 1200;
  }
}

/** The last thing that happened, in words, for the line under the table. */
function eventWords(e: HandEvent | undefined, hero: Pos): string {
  if (!e) return '';
  const who = (p: Pos) => (p === hero ? 'You' : SEAT_NAME[p]);
  switch (e.kind) {
    case 'post':
    case 'deal':
      return 'Cards are dealt';
    case 'act': {
      const m = e.move;
      const verb = (p: Pos, you: string, them: string) => (p === hero ? you : them);
      if (m.kind === 'fold') return `${who(e.pos)} ${verb(e.pos, 'fold', 'folds')}`;
      if (m.kind === 'check') return `${who(e.pos)} ${verb(e.pos, 'check', 'checks')}`;
      if (m.allIn) return `${who(e.pos)} ${verb(e.pos, 'go', 'goes')} all in for ${chips(m.to)}`;
      if (m.kind === 'call') return `${who(e.pos)} ${verb(e.pos, 'call', 'calls')} ${chips(m.added)}`;
      if (m.kind === 'bet') return `${who(e.pos)} ${verb(e.pos, 'bet', 'bets')} ${chips(m.to)}`;
      return `${who(e.pos)} ${verb(e.pos, 'raise', 'raises')} to ${chips(m.to)}`;
    }
    case 'collect':
      return e.returned ? `${chips(e.returned.amount)} goes back to ${who(e.returned.pos) === 'You' ? 'you' : who(e.returned.pos)}` : '';
    case 'board':
      return e.street === 'flop' ? 'The flop' : e.street === 'turn' ? 'The turn' : 'The river';
    case 'show':
      return 'Showdown';
    case 'win':
      return e.winners.length > 1
        ? 'The pot is split'
        : `${who(e.winners[0])} ${e.winners[0] === hero ? 'win' : 'wins'} ${chips(e.amount)}`;
  }
}

const VERDICT: Record<Verdict, { title: string; icon: 'checkmark.circle.fill' | 'xmark.circle.fill'; ink: string }> = {
  best: { title: 'Best play', icon: 'checkmark.circle.fill', ink: brand.gold },
  size: { title: 'Right move', icon: 'checkmark.circle.fill', ink: brand.gold },
  ok: { title: 'Good too', icon: 'checkmark.circle.fill', ink: '#8fb5ff' },
  miss: { title: 'Not this time', icon: 'xmark.circle.fill', ink: 'rgba(255,255,255,0.6)' },
};

/** A move button: fold red, check and call blue, bets and raises green, as at the table. */
function ChoiceButton({ c, onPress }: { c: Choice; onPress: () => void }) {
  const bg = c.kind === 'fold' ? '#ff453a' : c.kind === 'check' || c.kind === 'call' ? '#0a84ff' : brand.raise;
  const [word, ...rest] = c.label.split(' ');
  const amount = rest.join(' ').replace(/^to /, '');
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={c.label}
      onPress={onPress}
      outerStyle={{ flex: 1 }}
      style={{
        minHeight: 60,
        borderRadius: radius.md,
        borderCurve: 'continuous',
        backgroundColor: bg,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 6,
      }}
    >
      <Text maxFontSizeMultiplier={1.3} style={{ color: '#ffffff', fontSize: 17, fontWeight: '800' }}>
        {c.label.startsWith('All in') ? 'All in' : word}
      </Text>
      {!!amount && (
        <Text
          maxFontSizeMultiplier={1.3}
          numberOfLines={1}
          style={[{ color: 'rgba(255,255,255,0.88)', fontSize: 13, fontWeight: '700' }, NUM]}
        >
          {c.label.startsWith('All in') ? amount.replace(/^in /, '') : c.kind === 'raise' ? `to ${amount}` : amount}
        </Text>
      )}
    </PressableScale>
  );
}

function WhiteButton({ title, onPress, quiet }: { title: string; onPress: () => void; quiet?: boolean }) {
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      outerStyle={{ flex: 1 }}
      style={{
        minHeight: 54,
        borderRadius: radius.full,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: quiet ? 'rgba(255,255,255,0.14)' : brand.paper,
      }}
    >
      <Text maxFontSizeMultiplier={1.3} style={{ color: quiet ? '#ffffff' : '#0b1b48', fontSize: 17, fontWeight: '800' }}>
        {title}
      </Text>
    </PressableScale>
  );
}

/** The bookmark beside Done: saves the hand to Saved hands, gold once it's in; a tap again takes it back out. */
function SaveButton({ saved, onPress }: { saved: boolean; onPress: () => void }) {
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={saved ? 'Saved. Tap to remove it from Saved hands.' : 'Save to Saved hands'}
      onPress={onPress}
      style={{ width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.14)' }}
    >
      <SwapIcon name={saved ? 'bookmark.fill' : 'bookmark'} size={20} color={saved ? brand.gold : '#ffffff'} />
    </PressableScale>
  );
}

/** The panel at the bottom: a dark glass card that holds the setting, the choices, the reasoning or the end. */
function Panel({ children, k }: { children: React.ReactNode; k: string }) {
  const reduce = useReduceMotion();
  return (
    <Animated.View
      key={k}
      entering={enter(reduce)}
      exiting={exit(reduce)}
      style={{
        borderRadius: 26,
        borderCurve: 'continuous',
        backgroundColor: 'rgba(8,16,44,0.94)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        padding: spacing.md,
        gap: spacing.sm,
        boxShadow: '0 -6px 30px rgba(0,0,0,0.35)',
      }}
    >
      {children}
    </Animated.View>
  );
}

function Label({ children }: { children: string }) {
  return (
    <Text
      maxFontSizeMultiplier={1.3}
      style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12, fontWeight: '800', letterSpacing: 0.8, textTransform: 'uppercase' }}
    >
      {children}
    </Text>
  );
}

/** The end of a hand: every decision again, street by street, with your move, the move made and the reasoning. */
function StreetRecap({ decisions, picks, verdicts }: { decisions: PlayedHand['decisions']; picks: Choice[]; verdicts: Verdict[] }) {
  return (
    <View style={{ gap: spacing.sm }}>
      <Label>Street by street</Label>
      {decisions.map((d, n) => {
        const v = verdicts[n];
        const mine = picks[n];
        const first = n === 0 || decisions[n - 1].street !== d.street;
        return (
          <View key={d.event} style={{ gap: 4, padding: spacing.sm, borderRadius: radius.md, backgroundColor: 'rgba(255,255,255,0.07)' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
              {!!v && <Icon name={VERDICT[v].icon} size={18} color={VERDICT[v].ink} />}
              <ThemedText variant="headline" tone="onColor" style={{ fontFamily: ROUNDED, fontWeight: '800', flex: 1 }}>
                {first ? STREET_NAME[d.street] : `${STREET_NAME[d.street]}, again`}
              </ThemedText>
            </View>
            <ThemedText variant="subhead" tone="secondaryLabel" style={NUM}>
              {mine && mine.label !== d.answer.label ? `You: ${mine.label} · In the hand: ${d.answer.label}` : `${d.answer.label}`}
            </ThemedText>
            <ThemedText variant="subhead" tone="onColor">
              {d.say.why}
            </ThemedText>
            {!!d.say.range && (
              <ThemedText variant="footnote" tone="secondaryLabel">
                Their range: {d.say.range}
              </ThemedText>
            )}
          </View>
        );
      })}
    </View>
  );
}

/** One dot a decision: gold for good, dim for a miss, outlined for the one being asked. */
export function DecisionDots({ verdicts, total, current }: { verdicts: Verdict[]; total: number; current?: number }) {
  return (
    <View
      accessible
      accessibilityLabel={`${verdicts.filter(goodVerdict).length} of ${verdicts.length} good so far, ${total} decisions`}
      style={{ flexDirection: 'row', gap: 5 }}
    >
      {Array.from({ length: total }, (_, i) => {
        const v = verdicts[i];
        return (
          <View
            key={i}
            style={{
              width: 18,
              height: 6,
              borderRadius: 3,
              backgroundColor: v
                ? v === 'miss'
                  ? 'rgba(255,255,255,0.28)'
                  : v === 'ok'
                    ? '#8fb5ff'
                    : brand.gold
                : 'rgba(255,255,255,0.12)',
              borderWidth: i === current ? 1.5 : 0,
              borderColor: 'rgba(255,255,255,0.75)',
            }}
          />
        );
      })}
    </View>
  );
}

export function HandPlayer({
  hand,
  onDone,
  onNext,
  onFinish,
  header,
  saved,
  onSave,
}: {
  hand: PlayHand;
  onDone: () => void;
  onNext: () => void;
  /** The hand is in Saved hands: the bookmark at the end is gold. */
  saved?: boolean;
  /** The bookmark at the end: puts the hand in Saved hands, or takes it back out. */
  onSave?: () => void;
  /** Called once with how many decisions were good. */
  onFinish: (good: number, of: number) => void;
  /** Drawn above the table, given the decisions so far. */
  header: (verdicts: Verdict[], total: number, current?: number) => React.ReactNode;
}) {
  const played: PlayedHand = useMemo(() => playHand(hand), [hand]);
  const insets = useSafeAreaInsets();
  const reduce = useReduceMotion();
  const [rawPhase, setPhase] = useState<Phase>('intro');
  const [i, setI] = useState(-1);
  const [verdicts, setVerdicts] = useState<Verdict[]>([]);
  const [picked, setPicked] = useState<Choice | null>(null);
  const [picks, setPicks] = useState<Choice[]>([]);
  const finished = useRef(false);
  const deal = played.events.findIndex((e) => e.kind === 'deal');
  const view = i < 0 ? played.start : played.views[i];
  const next = played.events[i + 1];
  const decision = next?.kind === 'act' && next.decision !== undefined ? played.decisions[next.decision] : undefined;
  // The hand stops at your move: while it's playing and the next event is a decision of yours, it's your turn.
  const phase: Phase = rawPhase === 'playing' && decision ? 'decide' : rawPhase;

  // The clock: one event at a time, each held long enough to read; it stops at your move and at the end.
  useEffect(() => {
    if (rawPhase !== 'playing') return;
    if (!next) {
      const t = setTimeout(() => setPhase('end'), 600);
      return () => clearTimeout(t);
    }
    if (decision) {
      haptic.turn();
      return;
    }
    const prev = played.events[i];
    const t = setTimeout(
      () => {
        setI(i + 1);
        sound(next, hand.hero);
      },
      readMs(prev, next.kind === 'act' && next.auto),
    );
    return () => clearTimeout(t);
  }, [rawPhase, i, next, decision, played.events, hand.hero]);

  useEffect(() => {
    if (phase !== 'end' || finished.current) return;
    finished.current = true;
    onFinish(verdicts.filter(goodVerdict).length, played.decisions.length);
    const won = view.winners.includes(hand.hero);
    if (won) haptic.success();
  }, [phase, verdicts, played.decisions.length, onFinish, view.winners, hand.hero]);

  const start = () => {
    haptic.select();
    playSound('shuffle');
    setI(deal);
    setPhase('playing');
  };

  const choose = (c: Choice) => {
    if (!decision) return;
    const v = verdict(decision, c);
    setPicked(c);
    setPicks((ps) => [...ps, c]);
    setVerdicts((vs) => [...vs, v]);
    setPhase('feedback');
    if (goodVerdict(v)) {
      haptic.success();
      playSound(v === 'ok' ? 'pop' : 'win');
    } else {
      haptic.failure();
      playSound('check');
    }
  };

  const carryOn = () => {
    haptic.tap();
    setPicked(null);
    setI(i + 1);
    if (next) sound(next, hand.hero);
    setPhase('playing');
  };

  // The table is drawn at the height the screen leaves above the choices, and shrinks from its top edge (scale, so
  // nothing moves inside it) when a taller panel comes up: the setting, the reasoning or the end. It never scrolls.
  const [areaH, setAreaH] = useState(0);
  const [panelH, setPanelH] = useState(0);
  const tableH = Math.max(300, Math.min(500, areaH - 150));
  const fit = phase === 'playing' ? 1 : Math.max(0.58, Math.min(1, (areaH - panelH - spacing.sm) / tableH));
  const scale = useSharedValue(1);
  useEffect(() => {
    scale.set(reduce ? fit : withTiming(fit, { duration: motion.base, easing: EASE_OUT }));
  }, [fit, reduce, scale]);
  const shrink = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));
  const lastWords = eventWords(played.events[i], hand.hero);
  const vNow = picked && decision ? verdict(decision, picked) : null;
  const scrollMax = Math.max(140, areaH - tableH * 0.58 - 120);

  return (
    <View style={{ flex: 1, paddingBottom: insets.bottom + spacing.sm }}>
      {header(
        verdicts,
        played.decisions.length,
        phase === 'decide' || phase === 'feedback' ? verdicts.length - (phase === 'feedback' ? 1 : 0) : undefined,
      )}
      <View style={{ flex: 1 }} onLayout={(e) => setAreaH(Math.round(e.nativeEvent.layout.height))}>
        {areaH > 0 && (
          <Animated.View style={[{ paddingHorizontal: spacing.sm, transformOrigin: 'top' }, shrink]}>
            <HandTable played={played} view={view} height={tableH} deciding={phase === 'decide'} />
          </Animated.View>
        )}
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: tableH + 6,
            minHeight: 26,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {phase === 'playing' && !!lastWords && (
            <Animated.Text
              key={`${i}-${lastWords}`}
              entering={FadeIn.duration(180)}
              exiting={FadeOut.duration(140)}
              maxFontSizeMultiplier={1.3}
              style={{ color: 'rgba(255,255,255,0.8)', fontSize: 15, fontWeight: '600' }}
            >
              {lastWords}
            </Animated.Text>
          )}
        </View>

        <View
          style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: spacing.md }}
          onLayout={(e) => setPanelH(Math.round(e.nativeEvent.layout.height))}
        >
          {phase === 'intro' && (
            <Panel k="intro">
              <Label>{gameLine(hand)}</Label>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                <ThemedText variant="title2" tone="onColor" style={{ fontFamily: ROUNDED, fontWeight: '800', flex: 1 }}>
                  You’re in {seatWords(hand, hand.hero)} with{' '}
                  {cardsOf(hand.cards)
                    .map((c) => c[0].replace('T', '10'))
                    .join('-')}
                  {cardsOf(hand.cards)[0][1] === cardsOf(hand.cards)[1][1] ? ' suited' : ''}
                </ThemedText>
              </View>
              <View style={{ gap: 6 }}>
                {(Object.entries(hand.seats) as [Pos, { stack: number; type?: string }][]).map(([p, s]) => (
                  <View key={p} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                    <View
                      style={{
                        minWidth: 52,
                        paddingHorizontal: 6,
                        height: 22,
                        borderRadius: 6,
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: p === hand.hero ? brand.gold : 'rgba(255,255,255,0.12)',
                      }}
                    >
                      <Text
                        maxFontSizeMultiplier={1.2}
                        style={{ fontSize: 12, fontWeight: '800', color: p === hand.hero ? brand.goldInk : '#ffffff' }}
                      >
                        {SEAT_NAME[p]}
                      </Text>
                    </View>
                    <ThemedText variant="subhead" tone="onColor" style={{ flex: 1 }} numberOfLines={1}>
                      {p === hand.hero ? 'You' : (s.type ?? 'Player')}
                    </ThemedText>
                    <ThemedText variant="subhead" tone="secondaryLabel" style={NUM}>
                      {chips(s.stack)} · {inBlinds(s.stack, hand.bb)}
                    </ThemedText>
                  </View>
                ))}
              </View>
              {!!hand.setup && (
                <ThemedText variant="subhead" tone="secondaryLabel">
                  {hand.setup}
                </ThemedText>
              )}
              <View style={{ flexDirection: 'row', marginTop: spacing.xs }}>
                <WhiteButton title="Deal" onPress={start} />
              </View>
            </Panel>
          )}

          {phase === 'decide' && decision && (
            <Panel k={`decide-${i}`}>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
                <ThemedText variant="title3" tone="onColor" style={{ fontFamily: ROUNDED, fontWeight: '800' }}>
                  Your move
                </ThemedText>
                <ThemedText variant="subhead" tone="secondaryLabel" style={NUM}>
                  Pot {chips(decision.pot)}
                  {decision.toCall > 0 ? ` · ${chips(decision.toCall)} to call` : ''}
                </ThemedText>
              </View>
              <View style={{ flexDirection: 'row', gap: spacing.xs }}>
                {decision.choices.map((c) => (
                  <ChoiceButton key={`${c.kind}-${c.to}`} c={c} onPress={() => choose(c)} />
                ))}
              </View>
            </Panel>
          )}

          {phase === 'feedback' && decision && picked && vNow && (
            <Panel k={`feedback-${i}`}>
              <ScrollView style={{ maxHeight: scrollMax }} contentContainerStyle={{ gap: spacing.sm }} showsVerticalScrollIndicator={false}>
                <Animated.View entering={popIn()} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                  <Icon name={VERDICT[vNow].icon} size={26} color={VERDICT[vNow].ink} />
                  <ThemedText variant="title3" tone="onColor" style={{ fontFamily: ROUNDED, fontWeight: '800', flex: 1 }}>
                    {VERDICT[vNow].title}
                  </ThemedText>
                  <Label>{STREET_NAME[decision.street]}</Label>
                </Animated.View>
                {vNow !== 'best' && (
                  <ThemedText variant="subhead" tone="secondaryLabel" style={NUM}>
                    {vNow === 'size'
                      ? `In the hand the size was ${decision.answer.label.replace(/^(Bet|Raise to) /, '')}.`
                      : `In the hand: ${decision.answer.label}.`}
                  </ThemedText>
                )}
                <ThemedText variant="body" tone="onColor">
                  {decision.say.why}
                </ThemedText>
                {!!decision.say.range && (
                  <View style={{ gap: 4, padding: spacing.sm, borderRadius: radius.md, backgroundColor: 'rgba(255,255,255,0.07)' }}>
                    <Label>Their range</Label>
                    <ThemedText variant="subhead" tone="onColor">
                      {decision.say.range}
                    </ThemedText>
                  </View>
                )}
              </ScrollView>
              <View style={{ flexDirection: 'row' }}>
                <WhiteButton title="Continue" onPress={carryOn} />
              </View>
            </Panel>
          )}

          {phase === 'end' && (
            <Panel k="end">
              <ScrollView style={{ maxHeight: scrollMax }} contentContainerStyle={{ gap: spacing.sm }} showsVerticalScrollIndicator={false}>
                <Label>{hand.theme}</Label>
                <ThemedText variant="title2" tone="onColor" style={{ fontFamily: ROUNDED, fontWeight: '800' }}>
                  {hand.title}
                </ThemedText>
                <ThemedText variant="body" tone="onColor">
                  {hand.result}
                </ThemedText>
                <View
                  style={{
                    gap: 4,
                    padding: spacing.sm,
                    borderRadius: radius.md,
                    backgroundColor: 'rgba(245,183,0,0.12)',
                    borderWidth: 1,
                    borderColor: 'rgba(245,183,0,0.35)',
                  }}
                >
                  <Label>Remember</Label>
                  <ThemedText variant="subhead" tone="onColor">
                    {hand.takeaway}
                  </ThemedText>
                </View>
                <StreetRecap decisions={played.decisions} picks={picks} verdicts={verdicts} />
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                  <DecisionDots verdicts={verdicts} total={played.decisions.length} />
                  <ThemedText variant="subhead" tone="secondaryLabel" style={NUM}>
                    {verdicts.filter(goodVerdict).length} of {played.decisions.length} decisions good
                  </ThemedText>
                </View>
              </ScrollView>
              <View style={{ flexDirection: 'row', gap: spacing.xs }}>
                {onSave && <SaveButton saved={!!saved} onPress={onSave} />}
                <WhiteButton title="Done" onPress={onDone} quiet />
                <WhiteButton title="Next hand" onPress={onNext} />
              </View>
            </Panel>
          )}
        </View>
      </View>
    </View>
  );
}

function sound(e: HandEvent, hero: Pos) {
  if (e.kind === 'act') {
    if (e.auto) return;
    const m = e.move;
    playSound(m.kind === 'fold' ? 'fold' : m.kind === 'check' ? 'check' : m.allIn ? 'allin' : 'chip');
    if (e.pos === hero && m.added > 0) haptic.chip();
  } else if (e.kind === 'board') {
    playSound('flip');
    haptic.card();
  } else if (e.kind === 'collect') playSound('collect');
  else if (e.kind === 'deal') playSound('deal');
  else if (e.kind === 'win' && e.winners.includes(hero)) playSound('win');
}
