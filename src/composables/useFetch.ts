import {ref, watch, isRef, type Ref} from 'vue'

export function useFetch<T>(uri: string | Ref<string>) {
    const data = ref<T | undefined>();
    const loading = ref<boolean>(false);
    const error = ref<boolean>(false);

    async function execute(url?: string) {
        const finalUrl = url ?? (isRef(uri) ? uri.value : uri);
        if (!finalUrl) return;

        loading.value = true;
        error.value = false;

        try {
            const res = await fetch(finalUrl);
            data.value = (await res.json()) as T;
        } catch (err) {
            error.value = true;
        } finally {
            loading.value = false;
        }
    }

    if (isRef(uri)) {
        watch(uri, () => execute(), {immediate: true});
    } else {
        execute(uri);
    }

    return {
        data,
        loading,
        error,
        refetch: execute
    }
}