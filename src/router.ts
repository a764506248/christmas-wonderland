import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { BLOG_ARTICLE_LIST } from './data/blogArticles';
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
    ...BLOG_ARTICLE_LIST.map(
      (article): RouteRecordRaw => ({
        path: `/${article.slug}`,
        name: `blog-${article.slug}`,
        component: BlogArticlePage,
        props: { slug: article.slug },
      }),
    ),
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
