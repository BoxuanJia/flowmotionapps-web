import icon from '../assets/video-wallpaper/icon.png';
import add from '../assets/video-wallpaper/1.jpg';
import apply from '../assets/video-wallpaper/2.jpg';
import trim from '../assets/video-wallpaper/3.jpg';
import crop from '../assets/video-wallpaper/4.jpg';
import loop from '../assets/video-wallpaper/5.jpg';
import result from '../assets/video-wallpaper/6.jpg';
export const site = { url: 'https://flowmotionapps.com', email: 'jufengdongman@gmail.com' };
export const app = {
 name: 'Video Live Wallpaper Maker', availableOnPlay: true, offersInAppPurchases: true, url: '/video-wallpaper/', play: 'https://play.google.com/store/apps/details?id=com.yiflow.videowallpaper', privacy: '/apps/video-wallpaper/privacy/', icon,
 description: 'Turn your own videos into live wallpapers on Android. Preview, crop, scale and position your video before applying it to your screen.',
 screenshots: [
 { image: add, title: 'Start with your video', alt: 'Video Wallpaper showing a selected MP4 video and Set as Wallpaper control.' },
 { image: apply, title: 'Preview. Apply. Enjoy.', alt: 'Android live wallpaper preview with the Set wallpaper button.' },
 { image: trim, title: 'Choose your moment', alt: 'Video editor with a timeline for trimming a video clip.' },
 { image: crop, title: 'Find the perfect fit', alt: 'Crop editor with pinch to zoom and drag to reposition controls.' },
 { image: loop, title: 'Make it loop', alt: 'Video loop settings with an adjustable loop count.' },
 { image: result, title: 'Enjoy your new wallpaper', alt: 'Android home screen with a red moving-light video wallpaper.' },
 ],
};
export const organization = { '@context': 'https://schema.org', '@type': 'Organization', '@id': `${site.url}/#organization`, name: 'Flow Motion', url: site.url, description: 'Flow Motion is an Android app developer creating thoughtful apps for everyday life.', email: site.email };
