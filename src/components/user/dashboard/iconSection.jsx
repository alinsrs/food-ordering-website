import BoxIcon from "@/components/icon/boxIcon";
import {mdiAccount, mdiCart, mdiClock, mdiComment, mdiMessage} from "@mdi/js";
import BoxIcon2 from "@/components/icon/boxIcon2";

export default function IconSection() {
    return (
        <div>
            <div className="w-full flex flex-col lg:flex-row gap-4 items-stretch">
                <div className="w-full">
                    <div className="h-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

                        <BoxIcon icon={mdiClock} data={{title: 'روز', value: '230'}}></BoxIcon>

                        <BoxIcon icon={mdiCart} data={{title: 'خرید', value: '11'}}></BoxIcon>

                        <BoxIcon icon={mdiComment} data={{title: 'نظر', value: '4'}}></BoxIcon>

                        <BoxIcon icon={mdiAccount} data={{title: 'رستوران مورد علاقه', value: '3'}}></BoxIcon>

                    </div>
                </div>
                <div className="w-full lg:w-1/2">
                    <BoxIcon2 icon={mdiMessage} data={{description: 'کد تخفیف ۱۰ درصدی برای خرید بعدی یا تمدید محصولات', value: '2B44SJ69'}}/>
                </div>
            </div>
        </div>
    )
}