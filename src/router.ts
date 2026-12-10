import { createRouter, createWebHistory } from 'vue-router';
import HomePage from './pages/HomePage.vue';
import CreateGiftPage from './pages/CreateGiftPage.vue';
import GiftRoomPage from './pages/GiftRoomPage.vue';
import CalendarPage from './pages/CalendarPage.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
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
