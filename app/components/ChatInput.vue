<script setup lang="ts">
const { isStreaming = false } = defineProps<{
  isStreaming?: boolean;
}>();

const emit = defineEmits<{
  (e: "send-message", message: string): void;
}>();

const textareaRef = useTemplateRef("textareaRef");
const newMessage = ref("");
const handleSendMessage = () => {
  if (!newMessage.value.trim() || isStreaming) return;
  emit("send-message", newMessage.value.trim());
  newMessage.value = ""; // Clear the input after sending
  nextTick(() => {
    adjustTextareaHeight(); // Adjust height after clearing
    textareaRef.value?.focus(); // Refocus the textarea
  });
};

const payWithBkash = async () => {
  try {
    const response = await fetch('/api/bkash/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: 100,
        orderID: 'ORD1020069',
        intent: 'sale',
      }),
    });
    const data = await response.json();
    window.location.href = data.bkashURL;
  } catch (error) {
    console.error(error);
  }
};
const adjustTextareaHeight = async (): Promise<void> => {
  if (textareaRef.value) {
    textareaRef.value.style.height = "auto"; // Reset height
    await nextTick(); // Wait for the DOM to update
    // Adjust height based on scrollHeight
    textareaRef.value.style.height = `${textareaRef.value.scrollHeight}px`; // Set to scroll height
  }
};
onMounted(() => {
  textareaRef.value?.focus();
});

watch(
  () => isStreaming,
  async (value: boolean) => {
    if (!value) {
      await nextTick();
      textareaRef.value?.focus();
    }
  }
);
</script>

<template>
  <form class="message-form-wrapper" @submit.prevent="handleSendMessage">
    <textarea
      ref="textareaRef"
      v-model="newMessage"
      :disabled="isStreaming"
      :rows="1"
      class="message-input"
      @keydown.enter.prevent="handleSendMessage"
      @input="adjustTextareaHeight"
    />
    <UButton
      type="submit"
      :disabled="!newMessage || isStreaming"
      color="primary"
      variant="solid"
      icon="i-heroicons-paper-airplane"
      class="absolute right-3 bottom-3 rounded-full"
      square
    />
    <UButton
      color="primary"
      variant="solid"
      class="absolute right-14 bottom-3 rounded-full"
      @click="payWithBkash"
    >
      Pay with bKash
    </UButton>
  </form>
</template>

<style scoped>
.message-form-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease-in-out;
  border: 1px solid var(--ui-border);
  border-radius: 1.8rem;
  overflow: hidden;
  padding: 1rem 2rem 1rem 1.2rem;
  background-color: var(--ui-bg);
}

.message-form-wrapper:focus-within,
.message-form-wrapper:hover {
  transform: none;
}

.message-form-wrapper:hover {
  outline: none;
  box-shadow: none;
}

.message-input {
  width: 100%;
  padding: 0;
  margin-right: 1.5rem;
  resize: none;
  background-color: transparent;
  outline: none;
}

.message-form-wrapper:hover {
  outline: none;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.message-input:disabled {
  cursor: not-allowed;
}
</style>
