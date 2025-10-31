import type { RouteRecordRaw } from 'vue-router'
import Home from '@/views/tm2/home/index.vue'

export const module2Routes: RouteRecordRaw[] = [
    {
        path: '/module-2',
        children: [
            {
                path: 'home',
                component: Home,
            },
        ],
    },
]
