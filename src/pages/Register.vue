<script>
import MainH1 from '../components/MainH1.vue';
import { register } from '../services/auth';

export default {
    name: 'Register',
    components: { MainH1 },
    data() {
        return {
            user: {
                email: '',
                password: '',
            },
            loading: false,
            message: '',
            messageType: ''
        }
    },
    methods: {
        async handleSubmit() {
            this.message = '';
            try {
                this.loading = true;
                await register(this.user.email, this.user.password);
                this.message = 'Cuenta creada correctamente';
                this.messageType = 'success';
                this.user.email = '';
                this.user.password = '';
            } catch (error) {
                console.error(error);
                this.message = 'Email o contraseña incorrectos';
                this.messageType = 'error';
            } finally {
                this.loading = false;
            }
        }
    }
}
</script>

<template>
    <MainH1>Crear una nueva cuenta</MainH1>

    <div v-if="message" 
         :class="[
            'p-2 mb-4 rounded text-center',
            messageType === 'success' ? 'bg-green-100 text-green-700 border border-green-400' : 'bg-red-100 text-red-700 border border-red-400'
         ]">
        {{ message }}
    </div>

    <form 
        action="#"
        @submit.prevent="handleSubmit"
    >
        <div class="mb-4">
            <label for="email" class="block mb-2">Email</label>
            <input 
                type="email"
                id="email"
                class="w-full p-2 border border-gray-400 rounded"
                v-model="user.email"
            >
        </div>
        <div class="mb-4">
            <label for="password" class="block mb-2">Password</label>
            <input 
                type="password"
                id="password"
                class="w-full p-2 border border-gray-400 rounded"
                v-model="user.password"
            >
        </div>
        <button 
            type="submit" 
            class="transition px-4 py-2 rounded bg-slate-600 hover:bg-slate-500 focus:bg-slate-500 active:bg-slate-700 text-white"
            :disabled="loading"
        >
            {{ loading ? 'Creando...' : 'Crear cuenta' }}
        </button>
    </form>
</template>