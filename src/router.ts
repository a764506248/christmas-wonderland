import { createRouter, createWebHistory } from 'vue-router';
import HomePage from './pages/HomePage.vue';
import CreateGiftPage from './pages/CreateGiftPage.vue';
import GiftRoomPage from './pages/GiftRoomPage.vue';
import CalendarPage from './pages/CalendarPage.vue';
import SeoLandingPage from './pages/SeoLandingPage.vue';
import BlogIndexPage from './pages/BlogIndexPage.vue';
import BlogArticlePage from './pages/BlogArticlePage.vue';
import CountdownPage from './pages/CountdownPage.vue';
import DoorDetailPage from './pages/DoorDetailPage.vue';
import ParentsPage from './pages/ParentsPage.vue';
import PrivacyPage from './pages/PrivacyPage.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/christmas-countdown',
      name: 'countdown',
      component: CountdownPage,
    },
    {
      path: '/create',
      name: 'create',
      component: CreateGiftPage,
    },
    {
      path: '/gift/:code',
      name: 'gift-room',
      component: GiftRoomPage,
    },
    {
      path: '/calendar',
      name: 'calendar',
      component: CalendarPage,
    },
    {
      path: '/virtual-snowglobe',
      name: 'virtual-snowglobe',
      component: SeoLandingPage,
      props: { slug: 'virtual-snowglobe' },
    },
    {
      path: '/christmas-music-box',
      name: 'christmas-music-box',
      component: SeoLandingPage,
      props: { slug: 'christmas-music-box' },
    },
    {
      path: '/kids-christmas-games',
      name: 'kids-christmas-games',
      component: SeoLandingPage,
      props: { slug: 'kids-christmas-games' },
    },
    {
      path: '/friends-advent-calendar',
      name: 'friends-advent-calendar',
      component: SeoLandingPage,
      props: { slug: 'friends-advent-calendar' },
    },
    {
      path: '/blog',
      name: 'blog',
      component: BlogIndexPage,
    },
    {
      path: '/christmas-gift-box-for-kids-online',
      name: 'blog-kids-online',
      component: BlogArticlePage,
      props: { slug: 'christmas-gift-box-for-kids-online' },
    },
    {
      path: '/virtual-christmas-gift-box-ideas',
      name: 'blog-virtual-ideas',
      component: BlogArticlePage,
      props: { slug: 'virtual-christmas-gift-box-ideas' },
    },
    {
      path: '/free-online-christmas-gift-box-no-signup',
      name: 'blog-no-signup',
      component: BlogArticlePage,
      props: { slug: 'free-online-christmas-gift-box-no-signup' },
    },
    {
      path: '/christmas-gift-box-advent-calendar-guide',
      name: 'blog-advent-guide',
      component: BlogArticlePage,
      props: { slug: 'christmas-gift-box-advent-calendar-guide' },
    },
    {
      path: '/diy-digital-christmas-gift-box-with-postcard',
      name: 'blog-diy-postcard',
      component: BlogArticlePage,
      props: { slug: 'diy-digital-christmas-gift-box-with-postcard' },
    },
    {
      path: '/non-chocolate-advent-calendar-for-kids',
      name: 'blog-non-chocolate-advent',
      component: BlogArticlePage,
      props: { slug: 'non-chocolate-advent-calendar-for-kids' },
    },
    {
      path: '/christmas-gifts-for-grandchildren-far-away',
      name: 'blog-grandchildren-far-away',
      component: BlogArticlePage,
      props: { slug: 'christmas-gifts-for-grandchildren-far-away' },
    },
    {
      path: '/last-minute-christmas-gifts-for-kids',
      name: 'blog-last-minute-gifts',
      component: BlogArticlePage,
      props: { slug: 'last-minute-christmas-gifts-for-kids' },
    },
    {
      path: '/christmas-gifts-for-nieces-and-nephews',
      name: 'blog-nieces-nephews',
      component: BlogArticlePage,
      props: { slug: 'christmas-gifts-for-nieces-and-nephews' },
    },
    {
      path: '/classroom-christmas-countdown-activities',
      name: 'blog-classroom-countdown',
      component: BlogArticlePage,
      props: { slug: 'classroom-christmas-countdown-activities' },
    },
    {
      path: '/door/:day',
      name: 'door-detail',
      component: DoorDetailPage,
    },
    {
      path: '/parents',
      name: 'parents',
      component: ParentsPage,
    },
    {
      path: '/privacy',
      name: 'privacy',
      component: PrivacyPage,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' };
    }
    return { top: 0, behavior: 'smooth' };
  },
});
