import Header from "../header";
import Image from "next/image";

export default function About() {
  return (
    <div className="relative min-h-screen text-white">
      <div className="fixed inset-0 w-full">
        <Image
          src="/stars.webp"
          alt="background image"
          fill
          priority={true}
          className="object-cover brightness-50"
        />
      </div>
      <Header />
      <div className="relative grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 gap-16 font-[family-name:var(--font-geist-sans)]">
        <main className="flex flex-col gap-4 row-start-2 items-center z-10">
          <div className="text-xl sm:text-2xl font-bold text-center sm:text-center w-full">
            私について
          </div>
          <div className="w-40 sm:w-80 relative aspect-[16/9] group overflow-hidden rounded-2xl">
            <Image
              src="/bike.webp"
              alt="my bike image"
              fill
              quality={100}
              priority={true}
              sizes="(max-width: 640px) 160px, 320px"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </div>

          <div className="max-w-2xl space-y-5 leading-8">
            <p>長崎で生まれ育ち、大学では薬学を専攻しました。新卒採用を支援する会社で営業を経験し、2020年にエンジニアへ転身。受託開発、医療サービスの開発を経て、六然システムを立ち上げました。</p>
            <p>現在はHRTech事業で20名を超えるエンジニア組織の技術リードを務めています。担当プロダクトでは、開発PjMとしてリリースまでを完遂しました。その後はPdMとしてグロース施策を検討し、プロダクトオーナー（PO）との折衝を担っています。採用や育成、評価設計にも携わっています。</p>
            <h2 className="pt-5 text-xl font-bold">仕事で大切にしていること</h2>
            <p>自分がいなくてもチームがうまく回り始めたときに、一番やりがいを感じます。誰が進めるか決まっていない課題は自分から拾い、メンバーに仕事を任せるときには、進め方を決める権限も一緒に渡すようにしています。</p>
            <p>これからは、利用者の声を聞き、何をつくり、どう届けるかを考えるところから関わりたいです。営業と開発の両方で得た経験を、プロダクトと組織の成長に活かしていきます。</p>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-center w-xl sm:w-5/6 break-all mt-8">
            趣味
          </div>
          <div className="w-xl sm:w-5/6 text-center">
            読書・散歩・ギター・バレーボール・バイク・麻雀・温泉巡り・クラフトビール・etc...
          </div>
          <div className="text-xl sm:text-2xl font-bold text-center w-xl sm:w-5/6 break-all mt-8">
            大事にしている価値観
          </div>
          <div className="w-xl sm:w-5/6 text-center">
            寛容・感謝・尊敬・貢献・挑戦
          </div>
        </main>
      </div>
    </div>
  );
}