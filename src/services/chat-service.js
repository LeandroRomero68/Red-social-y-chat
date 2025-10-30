import supabase from '../services/supabase';

/**
 * trae los ultimos mensajes de la base de datos.
 * @returns {{id: number, email: string, body: string|null, created_at: string}}
 */
export async function loadLastGlovalChatMessages() {
    const { data, error } = await supabase
        .from('chat')
        .select(`
            *,
            user_profiles(
            email)
            `);
    
    if(error) {
        console.error('[chat.js loadLastGlovalChatMessages] Error al traer los mensajes: ', error);
        throw error;
    }

    return data;
}


/**
 * Graba un nuevo mensaje de chat.
 * 
 * @param {Promise<{id: string|number, email: string, body: string, created_at: string}} data
 * @return Promise
 */
export async function saveGlobalChatMessage(data) {
    console.log(data);
    const { error } = await supabase
    .from('chat')
    .insert({
        user_id: data.user_id,
        message: data.body,
    });

    if(error) {
        console.error('[chat.js saveGlobalChatMessage] Error al insertar el registro: ', error);
        throw error;
    }
}

/**
 * Se suscribe para recibir los nuevos mensajes de caht.
 * 
 * @param {({}) => void} callback
 * @return Promise
 */

export async function subscribeToGlobalChatNewMessages(callback) {
    const chatChannel = supabase.channel ('chat' ,{
            config: {
                broadcast: { 
                    self: true,
                },
            },
        });
    chatChannel.on(
        'postgres_changes',
        {
            event: 'INSERT',
            schema: 'public',
            table: 'chat',
        },
        data => {
            callback(data.new);
        }
    );
    chatChannel.subscribe();
}

/**
 * Recibe una fecha en formato string y la transforma.
 * 
 * @param {string} dateString - Fecha como la registra Supabase.
 * @returns {string} Fecha formateada.
 */
export function formatDate(dateString) {
    const date = new Date(dateString);

    const h = date.toLocaleTimeString("es-AR", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    });

    const d = date.toLocaleDateString("es-AR");

    return `a las ${h}, el ${d}`;
}
