import Image from "next/image";

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-900 via-black to-gray-900 text-white font-sans">
      {/* Header */}
      <header className="text-center py-8 shadow-lg bg-black/40">
        <h1 className="text-4xl font-bold">Stephen Hawking</h1>
        <p className="text-gray-300 mt-2">A Great Scientist and Thinker</p>
      </header>

      {/* Home Section */}
      <section id="home" className="text-center py-10 px-6">
        <h2 className="text-3xl font-semibold mb-4 text-indigo-300">Home</h2>
        <Image
          src="/1.jpg"
          alt="Stephen Hawking"
          width={300}
          height={300}
          className="rounded-xl mx-auto shadow-lg border-2 border-indigo-500"
        />
        <p className="mt-4 max-w-2xl mx-auto text-gray-300">
          Stephen Hawking ek mashhoor British scientist thay jinhen black holes aur universe ke raazon ko samajhne me khas maharat hasil thi.
          Unki zindagi ek misaal hai ke himmat aur ilm se insaan har mushkil ka samna kar sakta hai.
        </p>
      </section>

      {/* About Section */}
      <section id="about" className="py-10 px-6 bg-black/40 text-center">
        <h2 className="text-3xl font-semibold mb-4 text-indigo-300">About</h2>
        <Image
          src="/2.jpg"
          alt="Universe"
          width={300}
          height={200}
          className="rounded-xl mx-auto shadow-lg border-2 border-indigo-500"
        />
        <p className="mt-4 max-w-2xl mx-auto text-gray-300">
          Hawking ki kitaab <b>"A Brief History of Time"</b> ne science ko aam logon tak pahunchaya.
          Wo Cambridge University me Professor thay aur apni bimari ke bawajood unhone research jaari rakhi.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-10 px-6 text-center">
        <h2 className="text-3xl font-semibold mb-4 text-indigo-300">Contact</h2>
        <Image
          src="/3.jpg"
          alt="Contact"
          width={300}
          height={200}
          className="rounded-xl mx-auto shadow-lg border-2 border-indigo-500"
        />
        <p className="mt-4 max-w-2xl mx-auto text-gray-300">
          Stephen Hawking ki foundation aur unki likhi books duniya bhar me science aur umeed ka paighaam phaila rahi hain.
          Aap unki research aur quotes online dekh sakte hain.
        </p>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-400 text-sm bg-black/50">
        “However difficult life may seem, there is always something you can do and succeed at.” – Stephen Hawking
      </footer>
    </main>
  );
}
