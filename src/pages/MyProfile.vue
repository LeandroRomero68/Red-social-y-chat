<script>
import MainH1 from '../components/MainH1.vue';
import { subscribeToUserState } from '../services/auth';

export default {
    name: 'MyProfile',
    components: { MainH1 },
    data() {
        return {
            user: {
                id: null,
                email: null,
                display_name: null,
                career: null,
            },
            selectedField: 'email',
            fieldLabels: {
                email: 'Email',
                display_name: 'Nombre',
                career: 'Carrera',
            }
        }
    },
mounted() {
        this.unsubAuth = subscribeToUserState(newUserState => {
            this.user = newUserState;
        });
    },
    unmounted() {
        if (this.unsubAuth) {
            this.unsubAuth();
        }
    },
    computed: {
        selectedValue() {
            return this.user[this.selectedField];
        },
        selectedLabel() {
            return this.fieldLabels[this.selectedField] || this.selectedField;
        }
    }
}
</script>

<template>
    <div class="container mx-auto max-w-xl p-4">
        <!-- Botón Editar alineado a la derecha -->
        <div class="flex justify-end mb-2">
            <RouterLink 
                to="/mi-perfil/editar"
                class="px-3 py-1 rounded bg-slate-500 text-white hover:bg-slate-600 transition"
            >
                Editar
            </RouterLink>
        </div>

        <MainH1>Mi Perfil</MainH1>

        <div class="flex flex-col mb-10 p-8 shadow rounded bg-emerald-50">
            <h2 class="font-bold text-2xl mb-2">Avatar</h2>
            <p class="italic font-light text-slate-800 ms-8">{{ user.bio || "Aún no se escribió la biografía..." }}</p>
        </div>
        <!-- Mini navegación -->
        <div class="flex gap-2 mb-4">
            <button
                class="px-3 py-1 rounded bg-slate-500 text-white hover:bg-slate-600 transition"
                @click="selectedField = 'email'"
            >
                Email
            </button>
            <button
                class="px-3 py-1 rounded bg-slate-500 text-white hover:bg-slate-600 transition"
                @click="selectedField = 'display_name'"
            >
                Nombre
            </button>
            <button
                class="px-3 py-1 rounded bg-slate-500 text-white hover:bg-slate-600 transition"
                @click="selectedField = 'career'"
            >
                Carrera
            </button>
        </div>
        <div class="p-4 border rounded bg-slate-100">
            <span class="font-bold">{{ selectedLabel }}:</span>
            {{ selectedValue }}
        </div>
    </div>
</template>