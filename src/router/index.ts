import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    component: () => import("@/layouts/Navbar.vue"),
    children: [
      {
        path: "",
        name: "LandingPage",
        component: () => import("@/components/LandingPage/LandingPage.vue"),
      },
    ],
  },

  {
    path: "/dashboard",
    component: () => import("@/layouts/AdminLayout.vue"),
    children: [
      {
        path: "",
        redirect: { name: "Dashboard" },
      },
      {
        path: "overview",
        name: "Dashboard",
        component: () => import("@/components/Dashboard/Dashboard.vue"),
      },
    ],
  },

  {
    path: "/advance-themes",
    component: () => import("@/layouts/AdminLayout.vue"),
    children: [
      {
        path: "",
        name: "AdvanceThemes",
        component: () =>
          import("@/components/AdvanceTheme/AdvanceThemeList.vue"),
      },
      {
        path: "create",
        name: "CreateAdvanceThemes",
        component: () => import("@/components/AdvanceTheme/CreateTheme.vue"),
      },
      {
        path: "edit/:id",
        name: "EditAdvanceThemes",
        component: () => import("@/components/AdvanceTheme/EditTheme.vue"),
      },
    ],
  },
  {
    path: "/policy",
    name: "Policy",
    component: () => import("@/components/termandpolicy/Policy.vue"),
  },
  {
    path: "/terms",
    name: "Terms",
    component: () => import("@/components/termandpolicy/Terms.vue"),
  },

  //   {
  //     path: '/login',
  //     name: 'Login',
  //     component: () => import('@/views/Login.vue'),
  //   },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
