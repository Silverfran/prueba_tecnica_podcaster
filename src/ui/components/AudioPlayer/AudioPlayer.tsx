import styles from './AudioPlayer.module.css';

interface Props {
  src: string;
  title: string;
}

/** Reproductor HTML5 nativo, como pide el enunciado. Solo descarga los metadatos hasta que se pulsa play. */
export function AudioPlayer({ src, title }: Props) {
  return (
    // La API de iTunes no ofrece subtitulos ni transcripciones; una <track> vacia cumpliria
    // la regla sin ayudar a nadie.
    // eslint-disable-next-line jsx-a11y/media-has-caption
    <audio
      controls
      preload="metadata"
      src={src}
      aria-label={`Play ${title}`}
      className={styles.player}
    >
      Your browser does not support audio playback.
    </audio>
  );
}
