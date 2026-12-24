import { Icon } from '@/components/Icon';
import { useToast } from '@/components/Toast';
import { shrinkImage } from '@/lib/shrinkImage';
import styles from './CreateClan.module.css';
import type { StepProps } from './steps';

/** Figma 21645:93716. The clan's cover and picture; tap either to choose a photo. */
export function ClanImages({ form, update }: StepProps) {
  return (
    <div className={styles.images}>
      <ImageInput label="cover photo" className={styles.cover} image={form.cover} onChange={(cover) => update({ cover })} />
      <ImageInput label="Clan picture" className={styles.avatar} image={form.avatar} onChange={(avatar) => update({ avatar })} />
    </div>
  );
}

interface ImageInputProps {
  label: string;
  className: string;
  image?: string;
  onChange: (image: string) => void;
}

function ImageInput({ label, className, image, onChange }: ImageInputProps) {
  const showToast = useToast();
  return (
    <label className={className}>
      <input
        type="file"
        accept="image/*"
        className="visually-hidden"
        aria-label={`${image ? 'Change' : 'Add a'} ${label}`}
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = '';
          if (file) shrinkImage(file).then(onChange, () => showToast("Couldn't open that photo"));
        }}
      />
      {image && <img src={image} alt="" />}
      {!image && (
        <span className={styles.camera}>
          <Icon name="camera" />
        </span>
      )}
    </label>
  );
}
