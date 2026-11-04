import { redirect } from 'next/navigation';

export default function OrderPlacedRedirect() {
  redirect('/order-success');
}

