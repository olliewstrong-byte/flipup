// Play the hand's table: a deep blue felt, every seat round it with its position and stack (you at the bottom with
// your cards face up), the pot and the board in the middle. It draws the table as it stands after an event of the
// hand and animates what changed: chips slide out from a seat as it bets and sweep into the pot when the street ends,
// a move shows as a pill on the seat, cards fly off a seat that folds, board cards turn over as they land, and cards
// shown at the end turn face up. Seats are their positions and the players' styles, nothing more: no faces or names.
import { useState } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeOut, LinearTransition, withTiming, type EntryExitAnimationFunction } from 'react-native-reanimated';

import { CardBack, PlayingCard } from '@/components/table/playing-card';
import { useCountUp } from '@/components/table/count';
import { EASE_OUT, popIn } from '@/motion/presets';
import { useReduceMotion } from '@/motion/use-reduce-motion';
import { brand, gradient, motion, radius } from '@/theme';
import { cardsOf, chips, hasButton, SEAT_NAME, type PlayedHand, type Pos, type TableView } from '@train/hands/play';

const NUM = { fontVariant: ['tabular-nums' as const] };

/** Short stacks for the seats: 37,000 reads as 37K, 5,180 stays whole. */
export function shortChips(n: number): string {
  if (n < 10_000) return chips(n);
  if (n < 1_000_000) {
    const k = n / 1000;
    return `${k >= 100 ? Math.round(k) : Math.round(k * 10) / 10}K`;
  }
  return `${Math.round((n / 1_000_000) * 100) / 100}M`;
}

interface Spot {
  pos: Pos;
  x: number;
  y: number;
  hero: boolean;
}

/** Seats round an upright oval, you at the bottom, the rest clockwise in table order. */
function spots(seats: Pos[], hero: Pos, w: number, h: number): Spot[] {
  const n = seats.length;
  const at = seats.indexOf(hero);
  const cx = w / 2;
  const cy = h / 2;
  const rx = w / 2 - 38;
  const ry = h / 2 - 34;
  return seats.map((pos, i) => {
    const theta = (((i - at + n) % n) * 2 * Math.PI) / n;
    return { pos, x: cx - rx * Math.sin(theta), y: cy + ry * Math.cos(theta), hero: pos === hero };
  });
}

// Chips leave a seat and land in front of it (rule 1: ease-out), and later sweep into the pot, a little quicker than
// they came (rule 15). Both are built once per distance, outside any worklet.
function fromSeat(dx: number, dy: number): EntryExitAnimationFunction {
  return () => {
    'worklet';
    return {
      initialValues: { opacity: 0, transform: [{ translateX: dx }, { translateY: dy }, { scale: 0.95 }] },
      animations: {
        opacity: withTiming(1, { duration: motion.base, easing: EASE_OUT }),
        transform: [
          { translateX: withTiming(0, { duration: motion.base, easing: EASE_OUT }) },
          { translateY: withTiming(0, { duration: motion.base, easing: EASE_OUT }) },
          { scale: withTiming(1, { duration: motion.base, easing: EASE_OUT }) },
        ],
      },
    } as never;
  };
}
function toPot(dx: number, dy: number): EntryExitAnimationFunction {
  return () => {
    'worklet';
    return {
      initialValues: { opacity: 1, transform: [{ translateX: 0 }, { translateY: 0 }] },
      animations: {
        opacity: withTiming(0, { duration: motion.exit + 80, easing: EASE_OUT }),
        transform: [
          { translateX: withTiming(dx, { duration: motion.exit + 80, easing: EASE_OUT }) },
          { translateY: withTiming(dy, { duration: motion.exit + 80, easing: EASE_OUT }) },
        ],
      },
    } as never;
  };
}

/** A pill's colour by the move on it: fold quiet, check and call blue, bets and raises the table's green. */
function pillLook(last: string): { bg: string; ink: string } {
  if (last === 'Fold') return { bg: 'rgba(0,0,0,0.45)', ink: 'rgba(255,255,255,0.7)' };
  if (last === 'Check' || last.startsWith('Call')) return { bg: '#0a84ff', ink: '#ffffff' };
  return { bg: brand.raise, ink: '#ffffff' };
}

export function HandTable({
  played,
  view,
  height,
  deciding,
}: {
  played: PlayedHand;
  view: TableView;
  height: number;
  /** Your move is being asked: your seat glows gold. */
  deciding?: boolean;
}) {
  const reduce = useReduceMotion();
  const [width, setWidth] = useState(0);
  const hand = played.hand;
  const nine = played.seats.length > 6;
  const seatW = nine ? 62 : 70;
  const seatH = 38;
  const ss = width ? spots(played.seats, hand.hero, width, height) : [];
  const cx = width / 2;
  const cy = height / 2;
  const cardW = Math.min(44, Math.floor((width - 150) / 5.4)) || 40;
  const heroCards = cardsOf(hand.cards);
  const pot = useCountUp(view.pot, 450).value;
  const live = Object.values(view.seats).some((s) => s!.bet > 0);
  const summary = `Pot ${chips(view.pot)}. Board ${view.board.join(' ') || 'not dealt yet'}.`;

  return (
    <View
      accessible
      accessibilityLabel={summary}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      style={{ height, overflow: 'visible' }}
    >
      {/* The felt: an upright oval on a darker rail. */}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: 18,
          right: 18,
          top: 16,
          bottom: 16,
          borderRadius: 999,
          borderCurve: 'continuous',
          borderWidth: 7,
          borderColor: 'rgba(4,10,34,0.85)',
          ...gradient('radial-gradient(ellipse at 50% 40%, #2d5fd0 0%, #1a3a8f 55%, #0b1b48 100%)'),
          boxShadow: 'inset 0 4px 18px rgba(0,0,0,0.45), 0 10px 30px rgba(0,0,0,0.35)',
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: 30,
          right: 30,
          top: 28,
          bottom: 28,
          borderRadius: 999,
          borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.08)',
        }}
      />

      {/* The pot and the board. */}
      <View
        pointerEvents="none"
        style={{ position: 'absolute', left: 0, right: 0, top: cy - cardW * 0.7 - 40, alignItems: 'center', gap: 10 }}
      >
        <View
          style={{
            paddingHorizontal: 14,
            paddingVertical: 4,
            borderRadius: radius.full,
            backgroundColor: 'rgba(0,0,0,0.42)',
            opacity: view.pot || live ? 1 : 0,
          }}
        >
          <Text maxFontSizeMultiplier={1.2} style={[{ color: '#ffffff', fontSize: 14, fontWeight: '700' }, NUM]}>
            Pot {chips(pot)}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 4 }}>
          {Array.from({ length: 5 }, (_, i) => {
            const c = view.board[i];
            const firstNew = view.board.length === 3 ? 0 : view.board.length - 1;
            return c ? (
              <PlayingCard key={c} card={c} size="md" width={cardW} flip={!reduce} delay={Math.max(0, i - firstNew) * 90} />
            ) : (
              <View
                key={i}
                style={{
                  width: cardW,
                  height: Math.round(cardW * 1.4),
                  borderRadius: cardW * 0.18,
                  borderWidth: 1.5,
                  borderColor: 'rgba(255,255,255,0.14)',
                }}
              />
            );
          })}
        </View>
      </View>

      {ss.map((s) => {
        const seat = view.seats[s.pos]!;
        const inHand = seat.inHand;
        const folded = seat.folded;
        const winner = view.winners.includes(s.pos);
        const acting = view.acting === s.pos && !winner;
        const hot = s.hero && deciding;
        const shown = view.shown[s.pos];
        const w = s.hero ? seatW + 16 : seatW;
        // A seat that isn't in the hand is only its position, small and faint.
        const h = inHand ? seatH : 24;
        const top = s.y < cy;
        // Bets sit between the seat and the middle, nearer the seat.
        const bx = s.x + (cx - s.x) * 0.38;
        const by = s.y + (cy - s.y) * (top ? 0.42 : s.hero ? 0.52 : 0.36);
        return (
          <View key={s.pos} pointerEvents="none">
            {/* Cards: yours face up; theirs face down until shown; gone once folded. */}
            {inHand && !folded && (
              <Animated.View
                exiting={reduce ? FadeOut.duration(motion.exit) : toPot(cx - s.x, cy - s.y)}
                style={{
                  position: 'absolute',
                  left: s.x - (s.hero ? 38 : 22),
                  top: s.y - seatH / 2 - (s.hero ? 46 : 26),
                  flexDirection: 'row',
                  gap: s.hero ? 3 : 0,
                }}
              >
                {s.hero ? (
                  heroCards.map((c) => <PlayingCard key={c} card={c} size="md" width={36} />)
                ) : shown ? (
                  shown.map((c, i) => <PlayingCard key={c} card={c} size="sm" width={22} flip={!reduce} delay={i * 90} />)
                ) : (
                  <>
                    <View style={{ transform: [{ rotate: '-6deg' }] }}>
                      <CardBack w={20} small />
                    </View>
                    <View style={{ marginLeft: -8, transform: [{ rotate: '6deg' }] }}>
                      <CardBack w={20} small />
                    </View>
                  </>
                )}
              </Animated.View>
            )}
            <View
              style={{
                position: 'absolute',
                left: s.x - (inHand ? w : w - 14) / 2,
                top: s.y - h / 2,
                width: inHand ? w : w - 14,
                height: h,
                borderRadius: 12,
                borderCurve: 'continuous',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: s.hero ? 'rgba(4,10,34,0.92)' : inHand ? 'rgba(4,10,34,0.78)' : 'rgba(4,10,34,0.4)',
                borderWidth: hot || winner ? 2.5 : acting ? 2 : s.hero ? 1.5 : 1,
                borderColor: hot || winner ? brand.gold : acting ? '#8fd0ff' : s.hero ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.12)',
                boxShadow: hot || winner ? '0 0 16px rgba(245,183,0,0.55)' : acting ? '0 0 12px rgba(143,208,255,0.5)' : undefined,
                opacity: !inHand ? 0.5 : folded ? 0.45 : 1,
              }}
            >
              <Text
                maxFontSizeMultiplier={1.1}
                numberOfLines={1}
                style={{
                  fontSize: inHand ? 12 : 10.5,
                  fontWeight: '800',
                  color: inHand ? '#ffffff' : 'rgba(255,255,255,0.7)',
                  letterSpacing: 0.2,
                }}
              >
                {s.hero ? `You · ${SEAT_NAME[s.pos]}` : SEAT_NAME[s.pos]}
              </Text>
              {inHand && (
                <Text
                  maxFontSizeMultiplier={1.1}
                  numberOfLines={1}
                  style={[{ fontSize: 11.5, fontWeight: '700', color: seat.allIn ? brand.gold : 'rgba(255,255,255,0.75)' }, NUM]}
                >
                  {seat.allIn ? 'All in' : shortChips(seat.stack)}
                </Text>
              )}
            </View>
            {/* The dealer button, on the seat's outer corner. */}
            {hasButton(hand, s.pos) && (
              <View
                style={{
                  position: 'absolute',
                  left: s.x < cx ? s.x + w / 2 - 8 : s.x - w / 2 - 10,
                  top: s.y + h / 2 - 10,
                  width: 18,
                  height: 18,
                  borderRadius: 9,
                  backgroundColor: '#ffffff',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'inset 0 0 0 2px #1c1c1e',
                }}
              >
                <Text maxFontSizeMultiplier={1} style={{ fontSize: 9, fontWeight: '900', color: '#111111' }}>
                  D
                </Text>
              </View>
            )}
            {/* The move, as a pill on the seat. */}
            {seat.last && inHand && !winner && (
              <Animated.View
                key={`${s.pos}-${seat.last}`}
                entering={reduce ? undefined : popIn()}
                exiting={FadeOut.duration(motion.exit)}
                style={{
                  position: 'absolute',
                  left: s.x - 46,
                  width: 92,
                  top: s.y + seatH / 2 + 3,
                  alignItems: 'center',
                }}
              >
                <View
                  style={{
                    paddingHorizontal: 8,
                    height: 18,
                    borderRadius: 9,
                    justifyContent: 'center',
                    backgroundColor: pillLook(seat.last).bg,
                  }}
                >
                  <Text
                    maxFontSizeMultiplier={1}
                    numberOfLines={1}
                    style={[{ fontSize: 11, fontWeight: '800', color: pillLook(seat.last).ink }, NUM]}
                  >
                    {seat.last}
                  </Text>
                </View>
              </Animated.View>
            )}
            {/* Chips in front of the seat. */}
            {seat.bet > 0 && (
              <Animated.View
                key={`${s.pos}-${view.street}`}
                entering={reduce ? undefined : fromSeat(s.x - bx, s.y - by)}
                exiting={reduce ? FadeOut.duration(motion.exit) : toPot(cx - bx, cy - 40 - by)}
                layout={reduce ? undefined : LinearTransition.duration(motion.base).easing(EASE_OUT)}
                style={{ position: 'absolute', left: bx - 40, width: 80, top: by - 10, alignItems: 'center' }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 4,
                    paddingLeft: 3,
                    paddingRight: 8,
                    height: 20,
                    borderRadius: 10,
                    backgroundColor: 'rgba(0,0,0,0.55)',
                  }}
                >
                  <View
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 7,
                      backgroundColor: brand.gold,
                      borderWidth: 2,
                      borderStyle: 'dashed',
                      borderColor: '#fff3c4',
                    }}
                  />
                  <Text maxFontSizeMultiplier={1} style={[{ fontSize: 11.5, fontWeight: '800', color: '#ffffff' }, NUM]}>
                    {chips(seat.bet)}
                  </Text>
                </View>
              </Animated.View>
            )}
            {winner && (
              <Animated.View
                entering={reduce ? undefined : popIn()}
                style={{
                  position: 'absolute',
                  left: s.x - 50,
                  width: 100,
                  top: s.hero ? s.y - seatH / 2 - 74 : s.y + seatH / 2 + 3,
                  alignItems: 'center',
                }}
              >
                <View
                  style={{ paddingHorizontal: 10, height: 22, borderRadius: 11, justifyContent: 'center', backgroundColor: brand.gold }}
                >
                  <Text maxFontSizeMultiplier={1} style={[{ fontSize: 12, fontWeight: '900', color: brand.goldInk }, NUM]}>
                    Wins {shortChips(view.pot)}
                  </Text>
                </View>
              </Animated.View>
            )}
          </View>
        );
      })}
    </View>
  );
}
