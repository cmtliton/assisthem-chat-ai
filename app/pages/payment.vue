<template>
  <UContainer>
    <div v-if="loading">Loading...</div>
    <div v-else>
      <h1>Payment Status</h1>
      <p>{{ message }}</p>
    </div>
  </UContainer>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const loading = ref(true);
const message = ref('');

onMounted(async () => {
  const { status, paymentID } = route.query;

  if (status === 'success') {
    const response = await fetch(`/api/bkash/execute`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ paymentID }),
    });
    const data = await response.json();
    if (data.statusCode === '0000') {
      message.value = 'Payment successful';
    } else {
      message.value = 'Payment failed';
    }
  } else {
    message.value = 'Payment failed';
  }

  loading.value = false;
});
</script>
