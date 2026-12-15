import { useUser } from "@clerk/react";

export function useDisplayName() {
    const { isLoaded, user } = useUser();

    const displayName = 
        user?.firstName ||
        user?.username ||
        "Anonymous";

    return { isLoaded, isSignedIn: !!user, displayName };
}