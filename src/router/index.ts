import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'
import { module1Routes } from './modules/tm1'
import { module2Routes } from './modules/tm2'

const routes: RouteRecordRaw[] = [...module1Routes, ...module2Routes]

const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: routes,
})

export default router
