<script>
import { RouterView } from 'vue-router';
import { logout, subscribeToUserState } from './services/auth';

export default {
    name: 'App',
    data() {
        return {
            user: {
                id: null,
                email: null,
            },
        }
    },
    methods: {
        handleLogout() {
            logout();
            this.$router.push('/ingresar');
        }
    },
    mounted() {
        subscribeToUserState(newUserState => this.user = newUserState);
    }
}
</script>

<template>
    <nav class="flex flex-wrap justify-between items-center p-4 bg-slate-800 text-white shadow">
        <router-link 
            to="/" 
            class="text-2xl font-bold hover:text-slate-300 transition-colors"
        >
        EduFox
        </router-link>

        <ul class="flex gap-4 text-sm md:text-base">
            <li>
                <router-link 
                    to="/" 
                    class="hover:text-slate-300 transition-colors"
                >
                    Home
                </router-link>
            </li>
            <template v-if="user.id !== null">
            <li>
                <router-link 
                    to="/Chat" 
                    class="hover:text-slate-300 transition-colors"
                >
                    Chat
                </router-link>
            </li>
            <li>
                <router-link 
                    to="/mi-perfil" 
                    class="hover:text-slate-300 transition-colors"
                >
                    Perfil
                </router-link>
            </li>
            <li class="hover:text-white transition duration-200 ease-in-out">
                <router-link to="/mis-publicaciones">Mis publicaciones</router-link>
          </li>
                <li>
                    <form @submit.prevent="handleLogout">
                        <button 
                            type="submit" 
                            class="hover:text-slate-300 transition-colors"
                        >
                            Cerrar sesión
                        </button>
                    </form>
                </li>
            </template>
            <template v-else>
                <li>
                    <router-link 
                        to="/ingresar" 
                        class="hover:text-slate-300 transition-colors"
                    >
                        Iniciar sesión
                    </router-link>
                </li>
                <li>
                    <router-link 
                        to="/registro" 
                        class="hover:text-slate-300 transition-colors"
                    >
                        Registro
                    </router-link>
                </li>
            </template> 
        </ul>
    </nav>

<main class="container mx-auto p-4">
    <RouterView />
</main>
    <footer class="flex justify-center items-center h-16 bg-slate-900 text-white mt-8">
        <p>Leandro Romero D'Alegre - Clientes Web Mobile - DWN4AV - &copy; 2025</p>
    </footer>
</template>