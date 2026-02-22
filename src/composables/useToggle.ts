import {ref} from 'vue';

export function useToggle(initialValue: boolean = false) {
    const value = ref<boolean>(initialValue);

    const toggle = () => {
        value.value = !value.value;
    };

    return {value, toggle};
}