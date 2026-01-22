import LinkButton from "./LinkButton";

export default function Card() {
  return (
    <div className="max-w-sm w-full bg-card-background rounded-xl shadow-md overflow-hidden border py-10 px-8">
      <img src='/avatar-jessica.jpeg' alt="Avatar" className="w-24 h-24 rounded-full mx-auto mb-4" />
      <h1 className="text-2xl font-bold text-white mb-2 text-center">Jessica Randall</h1>
      <p className="text-green text-sm font-semibold text-center">
        London, United Kingdom
      </p>
      <p className="text-white text-base text-center my-5">"Front-end developer and avid reader."</p>

      <div className="flex flex-col gap-4">
        <LinkButton href="#">GitHub</LinkButton>
        <LinkButton href="#">Frontend Mentor</LinkButton>
        <LinkButton href="#">LinkedIn</LinkButton>
        <LinkButton href="#">Twitter</LinkButton>
        <LinkButton href="#">Instagram</LinkButton>
      </div>
    </div>
  );
}
