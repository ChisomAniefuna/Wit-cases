import { Stage } from '../stageshow/kit/stage';
import type { Act } from '../stageshow/kit/act';
import { Phone, LockScreen, Notification } from '../stageshow/kit/phone';
import { Thread, Bubble, Stamp } from '../stageshow/kit/messages';
import { Expand } from '../stageshow/kit/motion/Expand';
import { Collapse } from '../stageshow/kit/motion/Collapse';
import { Avatar } from '../stageshow/kit/parts/Avatar';
import './heroDemo.css';

// The landing page's hero, built with the stageshow kit (see REHEARSAL.md).
// One flow on one phone, played once when it scrolls into view:
// Edmund's lock screen with Priya's unanswered text (context), Clara's
// message arrives and is tapped (action), her chat opens out of the banner,
// the player picks a reply and she answers (payoff, also the poster).
// Every word comes from Case 1, so it is translated with the case.

export interface HeroLines {
  date: string;
  priya: string;
  priyaTime: string;
  now: string;
  name: string;
  back: string;
  today: string;
  c1: string;
  c2: string;
  pickA: string;
  pickB: string;
  reply: string;
  typeOwn: string;
}

type S = { note: boolean; open: boolean; picks: boolean; sent: boolean; typing: boolean; reply: boolean };

const START: S = { note: false, open: false, picks: false, sent: false, typing: false, reply: false };
const POSTER: S = { note: true, open: true, picks: false, sent: true, typing: false, reply: true };
const REST = { x: 300, y: 470 };

const script = async (a: Act<S>) => {
  await a.wait(1300);
  a.mark('arrives');
  await a.set({ note: true });
  await a.wait(1500);
  a.mark('tap');
  await a.click('note');
  await a.set({ open: true });
  await a.wait(1500);
  await a.set({ picks: true });
  await a.wait(1300);
  a.mark('pick');
  await a.click('pick');
  // The reply lifts out of the button it was picked from, as the buttons go
  await a.set({ sent: true, picks: false });
  await a.wait(900);
  await a.set({ typing: true });
  await a.wait(1700);
  a.mark('reply');
  await a.set({ typing: false, reply: true });
  await a.move(REST);
  await a.wait(2400);
};

const WALL = 'radial-gradient(120% 60% at 30% 0%, rgba(150, 190, 240, 0.3), transparent 62%), linear-gradient(170deg, #2a4a7c 0%, #182c4d 45%, #0d1728 100%)';

export default function HeroDemo({ lines: L }: { lines: HeroLines }) {
  const clara = <Avatar name={L.name} tone="ios" size={38} />;
  const note = (
    <Notification icon={clara} title={L.name} body={L.c1} time={L.now} />
  );
  return (
    <Stage<S>
      width={400}
      height={640}
      compact={{ below: 390, width: 358, height: 580 }}
      initial={START}
      poster={POSTER}
      script={script}
      play="once"
      theme="dark"
      cursor={{ at: REST, style: 'touch' }}
      className="hd"
    >
      {(s, rect, layout) => (
        <div className="hd-foot">
          <Phone width={layout === 'compact' ? 312 : 350} time="6:52" dark wallpaper={WALL} className="hd-phone">
            <LockScreen date={L.date} time="6:52" controls={false} stack="top" className="hd-lock">
              <Collapse open={s.note} reveal="drop">
                <div className="hd-note" data-target="note">{note}</div>
              </Collapse>
              <Notification icon={<Avatar name="Priya" tone="ios" size={38} />} title="Priya" body={L.priya} time={L.priyaTime} />
            </LockScreen>

            <div className="hd-app" data-open={s.open || undefined}>
              <Expand open={s.open} from={rect('note')} radius={22} face={note} className="hd-expand">
                <div className="hd-chat">
                  <div className="hd-bar">
                    <span className="hd-back">‹ {L.back}</span>
                    <Avatar name={L.name} tone="ios" size={30} />
                    <span className="hd-name">{L.name}</span>
                  </div>
                  <Thread className="hd-thread">
                    <Stamp>{L.today}</Stamp>
                    <Bubble from="them" tail={false}>{L.c1}</Bubble>
                    <Bubble from="them" tail={false}>{L.c2}</Bubble>
                    {s.sent && <Bubble from="me" tail={false} source="pick">{L.pickB}</Bubble>}
                    {(s.typing || s.reply) && <Bubble from="them" tail={false} typing={s.typing}>{L.reply}</Bubble>}
                  </Thread>
                  <Collapse open={s.picks} reveal="drop" className="hd-picks-wrap">
                    <div className="hd-picks">
                      <span className="hd-pick">{L.pickA}</span>
                      <span className="hd-pick" data-target="pick">{L.pickB}</span>
                    </div>
                  </Collapse>
                  <div className="hd-compose">{L.typeOwn}</div>
                </div>
              </Expand>
            </div>
          </Phone>
        </div>
      )}
    </Stage>
  );
}
