import { Metadata } from 'next';
import Image from 'next/image';
import photo from '@/assets/photo1.png';

export const metadata: Metadata = {
  title: 'Contact - DevNest',
  description: 'Contaccctt'
};

export default function ContactPage() {
  return (
    <div>
      <h1>Contact</h1>
      {/* <Image src="/photo1.png" alt="place" width={400} height={200} /> */}
      <Image src={photo} alt="place" width={200} height={200} />
    </div>
  );
}
