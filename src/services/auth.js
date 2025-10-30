import supabase from "./supabase";
import { 
    createUserProfile, 
    getUserProfileById, 
    updateUserProfile 
} from "./user-profiles";

let user = {
    id: null,
    email: null,
    name: null,
};

let observers = [];

loadInitialUserState();

async function loadInitialUserState() {
    try {
        const { data } = await supabase.auth.getUser();
        if (!data.user) return;

        updateUser({
            id: data.user.id,
            email: data.user.email,
        });

        await loadUserProfile(data.user.id);
    } catch (error) {
        console.error('[auth.js loadInitialUserState] Error:', error);
    }
}

async function loadUserProfile(userId) {
    try {
        const profileData = await getUserProfileById(userId);
        updateUser({
            name: profileData?.name || null,
        });
    } catch (error) {
        console.error('[auth.js loadUserProfile] Error al traer perfil:', error);
    }
}

export async function register(email, password) {
    try {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;

        await createUserProfile({ id: data.user.id, email });

        updateUser({ id: data.user.id, email: data.user.email });
        console.info("Usuario registrado:", data.user.email);
    } catch (error) {
        console.error('[auth.js register] Error:', error.message);
        throw error;
    }
}

export async function login(email, password) {
    try {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;

        updateUser({ id: data.user.id, email: data.user.email });
        return data.user;
    } catch (error) {
        console.error('[auth.js login] Error:', error.message);
        throw error;
    }
}

export async function logout() {
    try {
        const logueado = user.email;
        await supabase.auth.signOut();
        updateUser({ id: null, email: null, name: null });
        console.info("Sesión cerrada de", logueado);
    } catch (error) {
        console.error('[auth.js logout] Error:', error.message);
    }
}

export async function updateAuthUserProfile(data) {
    try {
        await updateUserProfile(user.id, data);
        updateUser(data);
    } catch (error) {
        console.error('[auth.js updateAuthUserProfile] Error:', error);
        throw error;
    }
}

export async function updateAuthEmail(newEmail) {
    try {
        const { data, error } = await supabase.auth.updateUser({ email: newEmail });
        if (error) throw error;

        updateUser({ email: data.user.email });
        return data;
    } catch (error) {
        console.error('[auth.js updateAuthEmail] Error:', error.message);
        throw error;
    }
}

export async function updateAuthPassword(newPassword) {
    try {
        const { data, error } = await supabase.auth.updateUser({ password: newPassword });
        if (error) throw error;
        return data;
    } catch (error) {
        console.error('[auth.js updateAuthPassword] Error:', error.message);
        throw error;
    }
}

export function subscribeToUserState(callback) {
    observers.push(callback);
    notify(callback);

    return () => {
        observers = observers.filter(obs => obs !== callback);
        console.log("[Observer auth] Observer removido. Stack actual:", observers);
    };
}

function notify(callback) {
    callback({ ...user });
}

function notifyAll() {
    observers.forEach(callback => notify(callback));
}

function updateUser(data) {
    user = { ...user, ...data };
    notifyAll();
}