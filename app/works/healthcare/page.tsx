"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import BackToTop from "../../../components/BackToTop";

export default function Page() {
    const [selectedImage, setSelectedImage] = useState<{
        src: string;
        alt: string;
    } | null>(null);

    const siteImages = [
        { src: "/healthcare01.png", alt: "トップページ" },
        { src: "/healthcare02.png", alt: "健康食品紹介ページ" },
        { src: "/healthcare03.png", alt: "化粧品紹介ページ" },
    ];

    const information = [
        {
            label: "Role",
            value: "デザイン／コーディング／レスポンシブ対応",
        },
        {
            label: "Tech",
            value: "HTML / CSS / JavaScript / SVG",
        },
        {
            label: "Type",
            value: "商品紹介・コーポレートサイト",
        },
        {
            label: "Target",
            value: "健康や美容に関心があり、商品の購入を\n検討しているユーザー",
        },
    ];

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-background px-6 text-foreground md:px-10">
                <div className="mx-auto max-w-7xl py-20">

                    {/* ページ上部 */}
                    <p className="font-editorial mb-5 text-sm tracking-[0.14em] text-muted">
                        WORKS DETAIL
                    </p>

                    <Link
                        href="/#works"
                        className="mb-10 inline-flex items-center gap-2 rounded-full border border-[#DED6D2] bg-[#F3ECE6] px-5 py-3 text-sm text-[#625B57] transition-colors hover:bg-[#E8DCD6] hover:text-[#965564]"
                    >
                        ← 制作実績に戻る
                    </Link>

                    <header className="mb-16 border-b border-border pb-10">
                        <p className="mb-4 text-xs tracking-[0.16em] text-muted">
                            CORPORATE SITE
                        </p>

                        <h1 className="font-heading-ja mb-5 text-3xl font-medium tracking-[0.08em] text-foreground md:text-4xl">
                            健康食品・化粧品
                        </h1>

                        <p className="text-sm leading-8 text-[#625B57] md:text-base">
                            デザイン / コーディング / レスポンシブ対応
                        </p>
                    </header>

                    {/* SITE IMAGE */}
                    <section className="mb-16">
                        <div className="mb-10 text-center">
                            <h2 className="font-editorial text-3xl font-normal tracking-[0.06em] text-[#B79D95] md:text-4xl">
                                SITE IMAGE
                            </h2>

                            <p className="mt-3 text-xs tracking-[0.15em] text-[#965564] md:text-sm">
                                サイトイメージ
                            </p>
                        </div>

                        <p className="mt-4 text-right text-xs leading-6 text-[#625B57]">
                            クリックすると拡大することができます
                        </p>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                            {siteImages.map((image) => (
                                <button
                                    key={image.src}
                                    type="button"
                                    onClick={() => setSelectedImage(image)}
                                    className="min-w-0 rounded-2xl border border-border bg-white/70 p-3 text-left transition hover:shadow-lg"
                                >
                                    <div className="overflow-hidden rounded-xl bg-white">
                                        <p className="my-4 px-1 text-center text-sm text-foreground">
                                            {image.alt}
                                        </p>

                                        <img
                                            src={image.src}
                                            alt={image.alt}
                                            className="block h-[800px] w-full object-cover object-top"
                                        />
                                    </div>
                                </button>
                            ))}
                        </div>

                        <p className="mt-4 text-right text-xs leading-6 text-[#625B57]">
                            ※守秘義務に配慮し、社名・一部情報の差し替え、および画像のぼかし加工を行って掲載しています。
                        </p>
                    </section>

                    {/* 制作情報 */}
                    <section className="mb-20">
                        <div className="grid gap-5 md:grid-cols-6">
                            {information.map((item) => (
                                <div
                                    key={item.label}
                                    className="rounded-2xl border border-border bg-white/70 p-6 md:col-span-2"
                                >
                                    <h2 className="font-editorial mb-4 text-xl font-normal tracking-[0.06em] text-[#B79D95] md:text-2xl">
                                        {item.label}
                                    </h2>

                                    <p className="whitespace-pre-line text-sm leading-8 text-foreground">
                                        {item.value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 制作背景・工夫した点 */}
                    <div className="mx-auto mb-20 max-w-5xl space-y-8">

                        {/* 01 制作背景 */}
                        <section className="rounded-3xl border border-border bg-white/70 p-6 md:p-10">
                            <div className="mb-8 flex items-center gap-5 border-b border-border pb-6">
                                <span className="font-editorial text-4xl text-[#B79D95] md:text-5xl">
                                    01
                                </span>

                                <div>
                                    <p className="font-editorial mb-1 text-sm tracking-[0.1em] text-[#B79D95]">
                                        BACKGROUND
                                    </p>

                                    <h2 className="text-xl font-medium tracking-[0.08em] text-foreground md:text-2xl">
                                        制作背景
                                    </h2>
                                </div>
                            </div>

                            <div className="space-y-6 text-sm leading-8 text-[#625B57] md:text-base md:leading-9">
                                <p>
                                    健康食品や化粧品を取り扱う企業の商品紹介サイトです。
                                    <br />
                                    商品の特徴や魅力を分かりやすく伝えるとともに、
                                    <br />
                                    ナチュラルで落ち着いた世界観を表現することを意識して制作しました。
                                </p>

                                <p>
                                    写真を主役としたシンプルなレイアウトをベースに、
                                    余白や文字のバランスを調整し、
                                    <br />
                                    商品の魅力が自然に伝わるデザインを目指しました。
                                </p>

                                <p>
                                    また、シンプルなデザインの中にも
                                    さりげない動きや変化を取り入れることで、
                                    <br />
                                    サイト全体の雰囲気を損なうことなく、
                                    印象に残るサイトになるよう工夫しました。
                                </p>
                            </div>
                        </section>

                        {/* 02 工夫した点 */}
                        <section className="rounded-3xl border border-border bg-white/70 p-6 md:p-10">
                            <div className="mb-8 flex items-center gap-5 border-b border-border pb-6">
                                <span className="font-editorial text-4xl text-[#B79D95] md:text-5xl">
                                    02
                                </span>

                                <div>
                                    <p className="font-editorial mb-1 text-sm tracking-[0.1em] text-[#B79D95]">
                                        DESIGN & INTERACTION
                                    </p>

                                    <h2 className="text-xl font-medium tracking-[0.08em] text-foreground md:text-2xl">
                                        工夫した点
                                    </h2>
                                </div>
                            </div>

                            <div className="space-y-8">

                                {/* POINT 01 */}
                                <div className="grid gap-3 md:grid-cols-[180px_1fr] md:gap-8">
                                    <div>
                                        <p className="font-editorial mb-1 text-xs tracking-[0.1em] text-[#B79D95]">
                                            POINT 01
                                        </p>

                                        <h3 className="text-sm font-medium text-foreground md:text-base">
                                            写真を主役とした
                                            <br />デザイン
                                        </h3>
                                    </div>

                                    <p className="text-sm leading-8 text-[#625B57] md:text-base">
                                        シンプルでナチュラルなデザインをベースに、
                                        写真の配置やサイズ、
                                        <br />
                                        余白のバランスを調整しました。
                                        <br />
                                        装飾を必要以上に増やさず、
                                        商品写真やイメージ写真が引き立つ構成にすることで、
                                        <br />
                                        落ち着きのある世界観を表現しました。
                                    </p>
                                </div>

                                <div className="border-t border-border" />

                                {/* POINT 02 */}
                                <div className="grid gap-3 md:grid-cols-[180px_1fr] md:gap-8">
                                    <div>
                                        <p className="font-editorial mb-1 text-xs tracking-[0.1em] text-[#B79D95]">
                                            POINT 02
                                        </p>

                                        <h3 className="text-sm font-medium text-foreground md:text-base">
                                            ぼかしを用いた
                                            <br />フェードイン
                                        </h3>
                                    </div>

                                    <p className="text-sm leading-8 text-[#625B57] md:text-base">
                                        スクロール時のフェードインには、
                                        ぼかした状態から徐々に鮮明になる
                                        <br />アニメーションを実装しました。
                                        <br />
                                        通常のフェードインとは異なる柔らかな動きを加えることで、
                                        <br />
                                        サイト全体のナチュラルで落ち着いた雰囲気を
                                        引き立てるよう工夫しました。
                                    </p>
                                </div>

                                <div className="border-t border-border" />

                                {/* POINT 03 */}
                                <div className="grid gap-3 md:grid-cols-[180px_1fr] md:gap-8">
                                    <div>
                                        <p className="font-editorial mb-1 text-xs tracking-[0.1em] text-[#B79D95]">
                                            POINT 03
                                        </p>

                                        <h3 className="text-sm font-medium text-foreground md:text-base">
                                            写真のリビール演出
                                        </h3>
                                    </div>

                                    <p className="text-sm leading-8 text-[#625B57] md:text-base">
                                        写真には、左から右へ幕が開くように表示される
                                        リビールアニメーションを実装しました。
                                        <br />
                                        テキストとは異なる表示演出を取り入れることで、
                                        写真へ自然に視線が向かうようにし、<br />
                                        写真を主役としたデザインがより印象に残るよう工夫しました。
                                    </p>
                                </div>

                                <div className="border-t border-border" />

                                {/* POINT 04 */}
                                <div className="grid gap-3 md:grid-cols-[180px_1fr] md:gap-8">
                                    <div>
                                        <p className="font-editorial mb-1 text-xs tracking-[0.1em] text-[#B79D95]">
                                            POINT 04
                                        </p>

                                        <h3 className="text-sm font-medium text-foreground md:text-base">
                                            見出しの
                                            <br />
                                            アニメーション
                                        </h3>
                                    </div>

                                    <p className="text-sm leading-8 text-[#625B57] md:text-base">
                                        見出しのフェードインに合わせて、
                                        下線が伸びるアニメーションを取り入れました。
                                        <br />
                                        セクションの切り替わりにさりげない動きを加え、
                                        <br />
                                        シンプルなレイアウトの中にも
                                        リズムや変化を感じられるよう工夫しました。
                                    </p>
                                </div>

                                <div className="border-t border-border" />

                                {/* POINT 05 */}
                                <div className="grid gap-3 md:grid-cols-[180px_1fr] md:gap-8">
                                    <div>
                                        <p className="font-editorial mb-1 text-xs tracking-[0.1em] text-[#B79D95]">
                                            POINT 05
                                        </p>

                                        <h3 className="text-sm font-medium text-foreground md:text-base">
                                            SVGによる
                                            <br />線画アニメーション
                                        </h3>
                                    </div>

                                    <p className="text-sm leading-8 text-[#625B57] md:text-base">
                                        SVGを活用し、イラストの線が
                                        手で描かれていくようなアニメーションを実装しました。
                                        <br />
                                        静的な装飾として配置するだけでなく、
                                        描画される過程も演出として取り入れることで、
                                        <br />
                                        ナチュラルな世界観に遊び心を加えました。
                                    </p>
                                </div>

                                <div className="border-t border-border" />

                                {/* POINT 06 */}
                                <div className="grid gap-3 md:grid-cols-[180px_1fr] md:gap-8">
                                    <div>
                                        <p className="font-editorial mb-1 text-xs tracking-[0.1em] text-[#B79D95]">
                                            POINT 06
                                        </p>

                                        <h3 className="text-sm font-medium text-foreground md:text-base">
                                            タイポグラフィと
                                            <br />余白設計
                                        </h3>
                                    </div>

                                    <p className="text-sm leading-8 text-[#625B57] md:text-base">
                                        文字サイズや字間、行間、コンテンツ間の余白を
                                        細かく調整し、<br />
                                        読みやすさとデザイン性の両立を意識しました。
                                        <br />
                                        写真とテキストのバランスにも配慮し、
                                        商品情報が自然に読み進められるよう、<br />
                                        視認性や情報の分かりやすさを重視しました。
                                    </p>
                                </div>

                            </div>
                        </section>
                    </div>

                </div>
            </main>

            {/* 画像拡大モーダル */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        type="button"
                        onClick={() => setSelectedImage(null)}
                        className="absolute right-5 top-5 z-10 rounded-full bg-white px-4 py-2 text-sm text-[#393735]"
                    >
                        閉じる ×
                    </button>

                    <div
                        className="max-h-[90vh] max-w-5xl overflow-y-auto rounded-xl bg-white"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={selectedImage.src}
                            alt={selectedImage.alt}
                            className="block h-auto w-full"
                        />
                    </div>
                </div>
            )}

            <BackToTop />
        </>
    );
}