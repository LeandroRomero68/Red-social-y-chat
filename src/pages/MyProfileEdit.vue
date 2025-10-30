<script>
import MainH1 from '../components/MainH1.vue';
import { subscribeToUserState, updateAuthUserProfile } from '../services/auth';

let unsubAuth = () => {}

export default {
    name: 'MyProfileEdit',
    components: { MainH1 },
    data() {
        return {
            user: {
                id: null,
                email: null,
                display_name: null,
                career: null,
            },
            profile: {
                display_name: null,
                bio: null,
                career: null,
            },
            updating: false,
            successMessage: '',
            errorMessage: '',
        }
    },
    methods: {
        async handleSubmit() {
            try {
                this.updating = true;
                await updateAuthUserProfile({
                    ...this.profile
                });
                this.updating = false;
                this.successMessage = 'Perfil actualizado correctamente';
                this.errorMessage = '';

                setTimeout(() => this.successMessage = '', 3000);
            } catch (error){
                this.updating = false;
                this.errorMessage = 'Ocurrió un error al actualizar el perfil';
                this.successMessage = '';

                setTimeout(() => this.errorMessage = '', 3000);
            }
        }
    },

    mounted() {
        unsubAuth = subscribeToUserState(newUserState => {
            this.user = newUserState;
            this.profile = {
                bio: this.user.bio,
                display_name: this.user.display_name,
                career: this.user.career,
            }
        });
    },
    unmounted() {
        unsubAuth();
    }
}
</script>

<template>
  <MainH1>Editar mi perfil</MainH1>
 
  <div v-if="successMessage" class="mb-4 flex items-center text-green-700 bg-green-100 border border-green-400 rounded p-2">
    <i class="fas fa-circle-check mr-2"></i>
    {{ successMessage }}
  </div>
  <div v-if="errorMessage" class="mb-4 flex items-center text-red-700 bg-red-100 border border-red-400 rounded p-2">
    <i class="fas fa-circle-exclamation mr-2"></i>
    {{ errorMessage }}
  </div>

  <form action="#" @submit.prevent="handleSubmit">
    <div class="mb-4">
      <label for="bio" class="block mb-2">Biografía</label>
      <textarea 
        id="bio" 
        class="w-full p-2 border border-gray-400 rounded"
        v-model="profile.bio"
      ></textarea>
    </div>
    <div class="mb-4">
      <label for="display_name" class="block mb-2">Nombre de usuario</label>
      <input 
        type="text"
        id="display_name"
        class="w-full p-2 border border-gray-400 rounded"
        v-model="profile.display_name"
      >
    </div>
    <div class="mb-4">
      <label for="career" class="block mb-2">Carrera</label>
      <input 
        type="text"
        id="career"
        class="w-full p-2 border border-gray-400 rounded"
        v-model="profile.career"
      >
    </div>
    <button
      type="submit"
      class="px-3 py-1 rounded bg-slate-500 text-white hover:bg-slate-600 transition"
    >
      Actualizar
    </button>
  </form>
</template>