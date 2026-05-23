import 'dotenv/config';

export default {
    name: 'Checkealo',
    slug: 'checkealo',
    extra: {
        supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL,
        supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_KEY,
    },
    plugins: [
        'expo-router'
    ]
};
