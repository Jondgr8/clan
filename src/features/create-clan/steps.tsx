import type { ReactNode } from 'react';
import naira from '@/assets/icons/naira.svg';
import shekel from '@/assets/icons/shekel.svg';
import { Icon, type IconName } from '@/components/Icon';
import { useToast } from '@/components/Toast';
import { ACCESS_LABEL } from '@/features/clan/types';
import { displayName, type Tribe } from '@/features/tribe/types';
import { plural } from '@/lib/format';
import { ClanImages } from './ClanImages';
import styles from './CreateClan.module.css';
import { givenRules, isAmount, MAX_DESCRIPTION, MAX_STRIKES, MAX_VIDEO_MB, nairaFee, swapCurrency, type ClanForm } from './form';
import { useDictation } from './useDictation';

export interface StepProps {
  form: ClanForm;
  update: (change: Partial<ClanForm>) => void;
}

function Heading({ title, text, main = false }: { title: ReactNode; text: string; main?: boolean }) {
  const Tag = main ? 'h1' : 'h2';
  return (
    <header className={styles.heading}>
      <Tag tabIndex={main ? -1 : undefined}>{title}</Tag>
      <p>{text}</p>
    </header>
  );
}

const ACCESS: { id: ClanForm['access']; icon: IconName; text: string }[] = [
  { id: 'free', icon: 'global', text: 'Anyone can join your Clan for free.' },
  { id: 'premium', icon: 'view-20', text: 'Members pay the required subscription fee to join.' },
  { id: 'exclusive', icon: 'locked', text: 'Members pay a subscription fee and must be approved before joining' },
];

/** Figma 21645:92885. */
export function TypeStep({ form, update }: StepProps) {
  return (
    <div className={styles.step}>
      <Heading
        main
        title={
          <>
            What type of Clan do you <br />
            want to create?
          </>
        }
        text="Choose how members will access your Clan."
      />
      <div className={styles.choices} role="radiogroup" aria-label="Clan type">
        {ACCESS.map(({ id, icon, text }) => (
          <label key={id}>
            <Icon name={icon} />
            <span className={styles.option}>
              <strong>{ACCESS_LABEL[id]}</strong>
              <span>{text}</span>
            </span>
            <input type="radio" name="access" checked={form.access === id} onChange={() => update({ access: id })} />
          </label>
        ))}
      </div>
      <Toggle
        icon="lock-20"
        title="Private"
        text="Members must request to join and be approved before they can access your Clan"
        on={form.isPrivate}
        onChange={(isPrivate) => update({ isPrivate })}
      />
      <Toggle
        icon="id"
        title="Adult content"
        text="Users must be over 18+ to view and contribute"
        on={form.adult}
        onChange={(adult) => update({ adult })}
      />
    </div>
  );
}

interface ToggleProps {
  icon: IconName;
  title: string;
  text: string;
  on: boolean;
  onChange: (on: boolean) => void;
}

function Toggle({ icon, title, text, on, onChange }: ToggleProps) {
  return (
    <label className={styles.toggle}>
      <Icon name={icon} />
      <span className={styles.option}>
        <strong>{title}</strong>
        <span>{text}</span>
      </span>
      <input type="checkbox" role="switch" checked={on} onChange={(event) => onChange(event.target.checked)} />
    </label>
  );
}

const FEE_NAMES = ['Subscription', 'Donation', 'Seed', 'Contribution', 'Support Fund', 'Savings', 'Levy', 'Gift', 'Access fee', 'Ticket price', 'Fee'];

/** Figma 21645:93612. Free clans have no fee to set. */
export function SetupStep({ form, update }: StepProps) {
  const inShekels = form.currency === 'SKL';
  return (
    <>
      <ClanImages form={form} update={update} />
      <div className={`${styles.step} ${styles.setup}`}>
        <Heading main title="Set up your Clan" text="A name and description help people understand what your clan is all about" />
        <label className={styles.field}>
          <span className={styles.label}>Clan name</span>
          <input
            className={styles.input}
            value={form.name}
            placeholder="Enter a clan name"
            maxLength={40}
            autoComplete="off"
            onChange={(event) => update({ name: event.target.value })}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>Clan description</span>
          <textarea
            className={styles.input}
            value={form.description}
            placeholder="Tell members what your Clan is about..."
            maxLength={MAX_DESCRIPTION}
            onChange={(event) => update({ description: event.target.value })}
          />
          <span className={styles.limit}>
            {form.description ? `${form.description.length} / ${MAX_DESCRIPTION}` : `Maximum ${MAX_DESCRIPTION} characters`}
          </span>
        </label>

        {form.access !== 'free' && (
          <>
            <div className={`${styles.field} ${styles.fee}`}>
              <label className={styles.field}>
                <span className={styles.label}>Customize membership fee</span>
                <input
                  className={styles.input}
                  value={form.feeName}
                  placeholder="Enter fee name"
                  maxLength={24}
                  autoComplete="off"
                  onChange={(event) => update({ feeName: event.target.value })}
                />
              </label>
              <p className={styles.suggest}>Suggestions:</p>
              <div className={styles.chips}>
                {FEE_NAMES.map((name) => (
                  <button key={name} type="button" aria-pressed={form.feeName === name} onClick={() => update({ feeName: name })}>
                    {name}
                  </button>
                ))}
              </div>
            </div>
            <div className={`${styles.field} ${styles.fee}`}>
              <label htmlFor="amount" className={styles.label}>
                Set membership fee
              </label>
              <p className={styles.hint}>Set the amount members will pay to join your Clan</p>
              <div className={styles.amount}>
                <span className={styles.currency}>
                  <img src={inShekels ? shekel : naira} alt="" />
                  {form.currency}
                </span>
                <input
                  id="amount"
                  value={form.amount}
                  placeholder="0"
                  inputMode="decimal"
                  autoComplete="off"
                  onChange={(event) => isAmount(event.target.value, form.currency) && update({ amount: event.target.value })}
                />
                <button type="button" aria-label={`Enter the fee in ${inShekels ? 'naira' : 'shekels'}`} onClick={() => update(swapCurrency(form))}>
                  <Icon name="swap" />
                </button>
              </div>
              <p className={styles.rate}>Rate: {inShekels ? '1 shekel = NGN 200.00' : 'NGN 200.00 = 1 shekel'}</p>
            </div>
          </>
        )}
      </div>
    </>
  );
}

/** Figma 21645:93739. */
export function VideoStep({ form, update, videoUrl }: StepProps & { videoUrl?: string }) {
  const showToast = useToast();
  const { listening, toggle } = useDictation(
    (text) => update({ caption: `${form.caption} ${text}`.trim().slice(0, MAX_DESCRIPTION) }),
    () => showToast("Couldn't hear you. Please type instead."),
  );

  function choose(file: File) {
    // Some systems report no type for MOV files.
    if (!['video/mp4', 'video/quicktime'].includes(file.type) && !/\.(mp4|mov)$/i.test(file.name)) {
      showToast('Please choose an MP4 or MOV video');
    } else if (file.size > MAX_VIDEO_MB * 1024 * 1024) {
      showToast(`That video is over ${MAX_VIDEO_MB} MB`);
    } else {
      update({ video: file });
    }
  }

  return (
    <div className={styles.step}>
      <Heading main title="Upload introductory video" text="Give new members a quick introduction to your Clan." />
      <div className={styles.drop} data-filled={Boolean(videoUrl)}>
        <label
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            const file = event.dataTransfer.files[0];
            if (file) choose(file);
          }}
        >
          <input
            type="file"
            accept="video/mp4,video/quicktime,.mp4,.mov"
            className="visually-hidden"
            aria-label={videoUrl ? 'Change video' : 'Add a video'}
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = '';
              if (file) choose(file);
            }}
          />
          {videoUrl ? (
            <>
              <video src={`${videoUrl}#t=0.1`} muted playsInline preload="metadata" />
              <span className={styles.fileName}>{form.video!.name}</span>
            </>
          ) : (
            <>
              <Icon name="upload" />
              MP4, MOV · Max {MAX_VIDEO_MB} MB
            </>
          )}
        </label>
        {videoUrl && (
          <button type="button" aria-label="Remove video" onClick={() => update({ video: undefined })}>
            <Icon name="close" />
          </button>
        )}
      </div>
      <div className={styles.field}>
        <label htmlFor="caption" className={styles.label}>
          Video description / caption (optional)
        </label>
        <div className={styles.caption}>
          <input
            id="caption"
            className={styles.input}
            value={form.caption}
            placeholder={listening ? 'Listening...' : 'Tell members what they can expect...'}
            maxLength={MAX_DESCRIPTION}
            autoComplete="off"
            onChange={(event) => update({ caption: event.target.value })}
          />
          {toggle && (
            <button type="button" aria-label="Dictate" aria-pressed={listening} onClick={toggle}>
              <Icon name="mic" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Figma 21658:28026. */
export function RulesStep({ form, update }: StepProps) {
  const { rules, strikes } = form;
  return (
    <div className={styles.step}>
      <Heading main title="Rules of engagement" text="Create clear expectations for how members should interact." />
      <fieldset className={styles.rules}>
        <legend>Set your clan rules</legend>
        <div>
          {rules.map((rule, index) => (
            <input
              key={index}
              value={rule}
              placeholder={`Rule ${index + 1}`}
              aria-label={`Rule ${index + 1}`}
              maxLength={120}
              autoComplete="off"
              // Only a rule added with the button below; the first three are there from the start.
              autoFocus={index > 2 && !rule}
              onChange={(event) => update({ rules: rules.with(index, event.target.value) })}
            />
          ))}
          <button type="button" onClick={() => update({ rules: [...rules, ''] })}>
            + Add another rule
          </button>
        </div>
      </fieldset>

      <Heading
        title="Strikes & banishment"
        text="Choose how many strikes a member can receive before they are banished from your Clan."
      />
      <div className={styles.strikes}>
        <p id="strikes">Number of strikes</p>
        <div role="group" aria-labelledby="strikes">
          <button type="button" aria-label="Fewer strikes" disabled={strikes === 1} onClick={() => update({ strikes: strikes - 1 })}>
            <Icon name="minus" />
          </button>
          <output>{strikes}</output>
          <button type="button" aria-label="More strikes" disabled={strikes === MAX_STRIKES} onClick={() => update({ strikes: strikes + 1 })}>
            <Icon name="add-16" />
          </button>
        </div>
      </div>
      <p className={styles.notice}>
        <Icon name="info" />
        Members who violate your Clan rules will receive a strike. Reaching the strike limit will result in banishment from
        the Clan.
      </p>
    </div>
  );
}

interface ReviewStepProps extends StepProps {
  tribe: Tribe;
  videoUrl?: string;
  onEdit: (step: number) => void;
}

/** Figma 21669:69606. */
export function ReviewStep({ form, update, tribe, videoUrl, onEdit }: ReviewStepProps) {
  const fee = nairaFee(form);
  return (
    <div className={`${styles.step} ${styles.review}`}>
      <Heading main title="Review your Clan" text="Make sure everything looks good before submitting your Clan for review." />
      <ClanImages form={form} update={update} />
      <Section title="Clan details" onEdit={() => onEdit(0)}>
        <Row label="Clan type:">
          {ACCESS_LABEL[form.access]}
          {form.isPrivate && ', Private'}
        </Row>
        <Row label="Age restriction:">{form.adult ? '18+' : 'None'}</Row>
      </Section>
      <Section title="About your Clan" onEdit={() => onEdit(1)}>
        <Row label="Tribe:">{displayName(tribe)}</Row>
        <Row label="Clan name:">{form.name.trim()}</Row>
        <Row label="Description:" long>
          {form.description.trim()}
        </Row>
        <Row label="Membership fee:">
          {form.access === 'free' ? 'Free' : `${form.feeName.trim()} · ₦${fee.toLocaleString('en')} / month`}
        </Row>
      </Section>
      <Section title="Welcome video" onEdit={() => onEdit(2)}>
        <Row label="Introduction video:">
          {videoUrl ? <video src={`${videoUrl}#t=0.1`} muted playsInline preload="metadata" /> : 'None'}
        </Row>
        {form.caption.trim() && (
          <Row label="Video description:" long>
            {form.caption.trim()}
          </Row>
        )}
      </Section>
      <Section title="Rules of engagement" onEdit={() => onEdit(3)}>
        <Row label="Rules of engagement:" long>
          <ol>
            {givenRules(form).map((rule, index) => (
              <li key={index}>{rule}</li>
            ))}
          </ol>
        </Row>
        <Row label="Strikes & banishment:">
          {form.strikes} {plural(form.strikes, 'strike')}
        </Row>
      </Section>
    </div>
  );
}

function Section({ title, onEdit, children }: { title: string; onEdit: () => void; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <h2>
        <button type="button" aria-label={`Edit ${title}`} onClick={onEdit}>
          {title}
          <Icon name="chevron-20" />
        </button>
      </h2>
      <dl>{children}</dl>
    </section>
  );
}

function Row({ label, long = false, children }: { label: string; long?: boolean; children: ReactNode }) {
  return (
    <div data-long={long || undefined}>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
