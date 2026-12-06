import icon from '../assets/halovibe/icon.png';
import featureGraphic from '../assets/halovibe/00-feature-graphic.png';
import clock from '../assets/halovibe/01-always-on-clock-faces.png';
import music from '../assets/halovibe/02-spectrum-and-player.png';
import edge from '../assets/halovibe/03-dot-matrix-edge-lighting.png';
import editor from '../assets/halovibe/04-clock-face-customization.png';

export const halovibe = {
  name: 'HaloVibe',
  url: '/apps/halovibe/',
  privacy: '/apps/halovibe/privacy/',
  play: 'https://play.google.com/store/apps/details?id=com.yiflow.edgelighting',
  description: 'Always-on clock faces, notification edge lighting and music visualizers for your Android lock screen.',
  icon,
  featureGraphic,
  features: [
    {
      title: 'Always-on clock faces',
      description: 'Choose a clock that suits your screen, from concentric dials to dot-matrix numbers.',
      image: clock,
      alt: 'A dark always-on display with a gold concentric clock dial.',
    },
    {
      title: 'Music visualizers',
      description: 'See a spectrum respond to your music. Supported players can show track details and playback controls on the clock screen.',
      image: music,
      alt: 'A circular spectrum clock above playback controls for a sample track.',
    },
    {
      title: 'Notification edge lighting',
      description: 'Let the edge of your screen light up for notifications from the apps you choose.',
      image: edge,
      alt: 'A dot-matrix clock framed by violet and gold edge lighting.',
    },
    {
      title: 'Personalize the details',
      description: 'Preview designs and adjust colors, date and battery display where the clock face supports them.',
      image: editor,
      alt: 'The HaloVibe editor showing a two-tone clock preview and color controls.',
    },
  ],
};
