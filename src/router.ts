import { createRouter, createWebHistory } from 'vue-router';
import HomePage from './pages/HomePage.vue';
import CreateGiftPage from './pages/CreateGiftPage.vue';
import GiftRoomPage from './pages/GiftRoomPage.vue';
import CalendarPage from './pages/CalendarPage.vue';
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
