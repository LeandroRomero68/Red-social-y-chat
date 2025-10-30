<script>
import MainH1 from '../components/MainH1.vue';
import { getUserProfileById } from '../services/user-profiles';

export default {
    name: 'UserProfile',
    components: { MainH1 },
    data() {
        return {
            user: {
                id: null,
                email: null,
                display_name: null,
                career: null,
            },
            loading: false,
            selectedField: null,
        }
    },
    computed: {
        selectedLabel() {
            switch (this.selectedField) {
                case 'email': return 'Email';
                case 'display_name': return 'Nombre';
                case 'career': return 'Carrera';
                default: return '';
            }
        },
        selectedValue() {
            return this.user[this.selectedField] || '';
        }
    },
    async mounted() {
        try {
            this.loading = true;
            this.user = await getUserProfileById(this.$route.params.id);
            this.loading = false;
        } catch (error) {
            this.loading = false;
            console.error('Error al cargar el perfil:', error);
        }
    },
}
</script>

<template>
    <MainH1 class="mb-4 font-bold text-black-200 dark:text-slate-300">
        Perfil de <span class="text-slate-700 dark:text-yellow-300">{{ user.email }}</span>
    </MainH1>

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
    <div class="p-4 border rounded bg-gray-100">
        <span class="font-bold">{{ selectedLabel }}:</span>
        {{ selectedValue }}
    </div>
</template>