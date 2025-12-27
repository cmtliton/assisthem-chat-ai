import { BkashGateway } from 'bkash-payment-gateway';
import { defineEventHandler, readBody, getQuery } from 'h3';

const bkash = new BkashGateway({
  baseURL: 'https://checkout.sandbox.bka.sh/v1.2.0-beta',
  key: 'abcdxx2369',
  username: 'bkashTest',
  password: 'bkashPassword1',
  secret: 'bkashSup3rS3cRet',
});

export default defineEventHandler(async (event) => {
  const { pathname } = event.node.req.url;

  if (pathname === '/api/bkash/create') {
    const body = await readBody(event);
    const payment = await bkash.createPayment(body);
    return payment;
  }

  if (pathname === '/api/bkash/execute') {
    const body = await readBody(event);
    const payment = await bkash.executePayment(body.paymentID);
    return payment;
  }

  if (pathname === '/api/bkash/query') {
    const query = getQuery(event);
    const payment = await bkash.queryPayment(query.paymentID);
    return payment;
  }

    if (pathname === '/api/bkash/callback') {
        const query = getQuery(event);
        // Handle the bKash callback here
        // For example, you can redirect the user to a success or failure page
        if (query.status === 'success') {
            return 'Payment successful';
        } else {
            return 'Payment failed';
        }
    }
});
