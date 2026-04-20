import Image from "next/image";

export default function AboutUsPage() {
    return (
        <div className="w-full">
            <div className="w-[80%] flex flex-col gap-6 mx-auto">
                <div className="w-full flex flex-col gap-6">
                    <h1 className="text-text-6 text-2xl font-bold">درباره ما</h1>
                    <p className="text-base leading-9">
                        ما اینجا جمع شدیم تا سفارش غذا را ساده‌تر، سریع‌تر و لذت‌بخش‌تر کنیم. پلتفرم ما یک مارکت‌پلیس
                        آنلاین برای سفارش غذاست که رستوران‌های متنوع شهر را در یک جا کنار هم آورده تا بتوانید به‌راحتی
                        منوی آن‌ها را ببینید، مقایسه کنید و غذای مورد علاقه‌تان را سفارش دهید.

                        هدف ما این است که بین مشتری‌ها و رستوران‌ها یک ارتباط مستقیم، شفاف و سریع ایجاد کنیم. با استفاده
                        از این پلتفرم، کاربران می‌توانند از میان صدها غذا و رستوران مختلف انتخاب کنند، نظرات دیگران را
                        بخوانند و سفارش خود را تنها در چند دقیقه ثبت کنند.

                        در طرف دیگر، ما به رستوران‌ها کمک می‌کنیم تا بدون پیچیدگی‌های فنی، فروش آنلاین خود را راه‌اندازی
                        کنند و به مشتریان بیشتری دسترسی داشته باشند. ما باور داریم که تکنولوژی می‌تواند تجربه سفارش غذا
                        را برای همه بهتر کند؛ هم برای کسانی که غذا سفارش می‌دهند و هم برای کسانی که آن را آماده می‌کنند.

                        ما همیشه در تلاشیم خدمات سریع‌تر، انتخاب‌های بیشتر و تجربه‌ای بهتر برای کاربران فراهم کنیم.
                    </p>

                    <div className="w-full flex flex-row gap-6">

                        {/*extra contents*/}
                        <div className="w-full md:w-[65%]">
                            <p className="text-base leading-9">
                                ما تلاش کرده‌ایم تجربه‌ای طراحی کنیم که در آن پیدا کردن غذای دلخواه ساده و سریع باشد. از
                                جستجوی هوشمند و دسته‌بندی‌های متنوع گرفته تا فیلترهای کاربردی، همه‌چیز برای این ساخته
                                شده که کاربران در کمترین زمان بتوانند بهترین انتخاب را داشته باشند. چه به دنبال یک وعده
                                سریع روزانه باشید و چه بخواهید برای یک دورهمی غذا سفارش دهید، این پلتفرم کمک می‌کند
                                انتخاب راحت‌تری داشته باشید.

                                اعتماد و رضایت کاربران برای ما اهمیت زیادی دارد. به همین دلیل تلاش می‌کنیم اطلاعات
                                رستوران‌ها، منوها و قیمت‌ها همیشه به‌روز و شفاف باشند. همچنین امکان ثبت نظر و امتیازدهی
                                به رستوران‌ها فراهم شده تا تجربه واقعی کاربران به دیگران کمک کند انتخاب بهتری داشته
                                باشند.

                                ما باور داریم که سفارش آنلاین غذا فقط یک سرویس ساده نیست؛ بلکه بخشی از سبک زندگی مدرن
                                است. به همین خاطر به‌طور مداوم در حال بهبود پلتفرم، اضافه کردن امکانات جدید و گسترش
                                همکاری با رستوران‌های بیشتر هستیم تا تجربه‌ای بهتر و کامل‌تر برای همه ایجاد کنیم.

                                این مسیر را با کمک کاربران و رستوران‌های همکار ادامه می‌دهیم و امیدواریم هر بار که از
                                این پلتفرم استفاده می‌کنید، تجربه‌ای سریع، ساده و رضایت‌بخش داشته باشید.
                            </p>
                        </div>


                        {/*pictures*/}
                        <div className="w-[35%]">
                            <div className="w-full grid grid-cols-3 gap-6">
                                <div className="w-full aspect-video relative col-span-2">
                                    <Image src={'https://mortazapashapour.com/wp-content/uploads/2026/04/download-4.jpeg'}
                                           alt={'sandwich'} fill></Image>
                                </div>
                                <div className="aspect-square relative">
                                    <Image src={'https://mortazapashapour.com/wp-content/uploads/2026/04/download-5.jpeg'}
                                           alt={'Kebab'} fill></Image>
                                </div>
                                <div className="aspect-square relative">
                                    <Image src={'https://mortazapashapour.com/wp-content/uploads/2026/04/download-1.jpeg'}
                                           alt={'Order'} fill></Image>
                                </div>
                                <div className="w-full aspect-video relative col-span-2">
                                    <Image src={'https://mortazapashapour.com/wp-content/uploads/2026/04/download-3.jpeg'}
                                           alt={'omelet'} fill></Image>
                                </div>
                                <div className="w-full aspect-video relative col-span-3">
                                    <Image src={'https://mortazapashapour.com/wp-content/uploads/2026/04/download-2.jpeg'}
                                           alt={'berger'} fill></Image>
                                </div>
                            </div>
                    </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
