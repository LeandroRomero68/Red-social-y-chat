<script>
import { nextTick } from 'vue';
import MainH1 from '../components/MainH1.vue';
import { loadLastGlovalChatMessages, saveGlobalChatMessage, subscribeToGlobalChatNewMessages } from '../services/chat-service'
import { subscribeToUserState } from '../services/auth';
import MainLoader from '../components/loaders/MainLoader.vue';


let unsubAuth = () => {};


export default {
    name: 'Chat',
    components: { MainH1, MainLoader },
    data() {
        return {
           messages: [], 
           loadingMessages: true,

           newMessage: {
                body: '',
           },

           user: {
            id: null,
            email: null,
            bio: null,
            career: null,
            display_name: null,
           },
        }
    },
    methods: {
        async sendMessage(){
            await saveGlobalChatMessage({
                body: this.newMessage.body,
                user_id: this.user.id,
                email: this.user.email,
            });
            this.newMessage.body = "";
        }
    },
    async mounted() {  
        unsubAuth = subscribeToUserState(newUserData => this.user = newUserData);

        subscribeToGlobalChatNewMessages(async newMessageReceived => { 
            this.messages.push(newMessageReceived);
            await nextTick();
            this.$refs.chatContainer.scrollTop = this.$refs.chatContainer.scrollHeight;
        });
    
        try {
            this.messages = await loadLastGlovalChatMessages();
            this.loadingMessages = false;

            await nextTick();
            this.$refs.chatContainer.scrollTop = this.$refs.chatContainer.scrollHeight;
        } catch (error) {
            // TODO: Manejar el error...
        }
    },
    unmounted() {
        unsubAuth();
    }
}
</script>


<template>
    <MainH1>EduChat</MainH1>

<div class="flex gap-4 p-6 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
    <!-- Chat messages -->
    <section
        ref="chatContainer"
        class="overflow-y-auto w-9/12 h-[80vh] p-6 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-2xl shadow"
    >
        <h2 class="sr-only">Lista de mensajes</h2>


<MainLoader v-if="loadingMessages" />

<ul 
    v-else
    class="flex flex-col gap-4">
    <li 
        v-for="message in messages"
        :key="message.id"
        class="flex flex-col gap-1 bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl shadow-sm"
    >
        <div class="flex items-center gap-1">
            <RouterLink
                :to="`/usuario/${message.user_id}`"
                class="font-bold text-blue-700 underline dark:text-blue-300"
            >
                {{ message.user_profiles.email }}
            </RouterLink>
            <span class="font-semibold text-blue-700 dark:text-blue-300">dijo:</span>
        </div>
        <div class="text-gray-700 dark:text-gray-200">{{ message.message }}</div>
        <div class="text-sm text-gray-500 dark:text-gray-400">{{ message.created_at }}</div>
    </li>
</ul>
    </section>

    <!-- Formulario -->
    <section class="w-3/12 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow border border-gray-300 dark:border-gray-700">
        <h2 class="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">Enviar un mensaje</h2>

        <form 
            action="#"
            @submit.prevent="() => sendMessage()"
        >
            <div class="mb-4">
                <div class="block mb-2">Email</div>
                <div class="font-bold">{{ user.email }}</div>
            </div>
            <div class="mb-4">
                <label for="email" class="block mb-1 font-medium">Mensaje</label>
                <textarea 
                    id="body" 
                    class="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-slate-500"
                    v-model="newMessage.body"
                ></textarea>
            </div>
            <button 
                type="submit" 
                class="w-full px-4 py-3 rounded-xl bg-slate-600 hover:bg-slate-500 active:bg-slate-700 text-white font-semibold transition"
            >
                Enviar
            </button>
        </form>
    </section>
</div>
</template>