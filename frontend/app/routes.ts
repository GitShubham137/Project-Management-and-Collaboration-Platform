import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

/**
 * This is "Config-based Routing" (React Router v7 / Remix style).
 * It uses a concept called NESTED ROUTING.
 * * Think of it like a PICTURE FRAME:
 * - The Layout (auth-layout.tsx) is the FRAME.
 * - The Routes (sign-in, sign-up, etc.) are the PICTURES inside that frame.
 */

export default [
    // 1. LAYOUT: This is the "Parent" or the "Frame".
    // Any UI/CSS defined in auth-layout.tsx will wrap around all the routes inside this array.
    // It uses an <Outlet /> component as a placeholder where the child routes will be injected.

    // 2. INDEX: This is the "Default" page for this specific path level.
        // If the user visits the base URL (e.g., mysite.com/), this file will load 
        // inside the auth-layout frame.

    // 3. ROUTE: These are the "Child" pages or the "Pictures".
        // When you go to "/sign-up", React Router takes sign-up.tsx and 
        // "injects" it exactly where the <Outlet /> is sitting in the auth-layout file.

    layout("routes/auth/auth-layout.tsx", [
        index("routes/root/home.tsx"), 
        route("sign-up", "routes/auth/sign-up.tsx"),
        route("sign-in", "routes/auth/sign-in.tsx"),
        route("verify-email", "routes/auth/verify-email.tsx"),
        route("reset-password", "routes/auth/reset-password.tsx"),
        route("forgot-password", "routes/auth/forgot-password.tsx"),
    ])
] satisfies RouteConfig;

/* EXAMPLE OF HOW THIS WORKS IN UI:
If auth-layout.tsx has: <div className="bg-blue-500"><Outlet /></div>

- Visiting /sign-in  => You see Sign-in form INSIDE a blue background.
- Visiting /sign-up  => You see Sign-up form INSIDE the SAME blue background.

This is why CSS changes in your auth-layout affect every page listed above!
*/