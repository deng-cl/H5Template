import type { RouteRecordRaw } from 'vue-router'
import Home from '@/views/tm1/home/index.vue'

export const module1Routes: RouteRecordRaw[] = [
    {
        path: '/module-1',
        children: [
            {
                path: 'home',
                component: Home,
            },
        ],
    },
]
