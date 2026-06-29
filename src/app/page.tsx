import { Noto_Sans, Inter } from 'next/font/google';

const notoSans = Noto_Sans();
const inter = Inter();

export default function Home() {
  return (
    <>
      <h1 className={`${notoSans.className} text-3xl`}>Title</h1>
      <p className={inter.className}>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptate ex
        earum iure facere illo? Exercitationem deserunt cumque consequatur qui
        nisi?
      </p>
    </>
  );
}
