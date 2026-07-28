import {
	ChevronRight,
	DollarSignIcon,
	Loader2,
	Trash2,
	WalletIcon,
} from "lucide-react";
import { useState } from "react";
import { useWatch } from "react-hook-form";
import { Button } from "~/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "~/components/ui/card";
import { FieldDescription, FieldTitle } from "~/components/ui/field";
import { Separator } from "~/components/ui/separator";
import { useGetTiers } from "~/services/ticket";
import { priceFormatter } from "~/utils";
import type { InformationForm } from "./Form";
import TicketInformation from "./TicketInformation";

type PaymentMethodProps = {
	onComplete?: () => Promise<void> | void;
	onRequestPayment?: () => Promise<void> | void;
};

export default function PaymentMethod({
	onComplete,
	onRequestPayment,
}: PaymentMethodProps) {
	const [loading, setLoading] = useState(false);
	const { ticketTier } = useWatch<InformationForm>();
	const { data: tiers, isLoading: isTiersLoading } = useGetTiers();

	const currentTier = tiers?.find((tier) => tier.id === ticketTier);

	return (
		<Card className="w-full">
			<TicketInformation />
			<CardContent>
				<Button variant="destructive" className="w-full" type="button">
					<Trash2 /> Hủy vé
				</Button>
			</CardContent>
			<Separator />
			<div className="space-y-0">
				<CardHeader>
					<CardTitle>Tổng số tiền cần thanh toán</CardTitle>
				</CardHeader>
				<CardContent>
					<h1 className="text-4xl font-extrabold">
						{isTiersLoading && <Loader2 className="animate-spin" size={48} />}
						{currentTier && priceFormatter.format(currentTier?.price)}
					</h1>
				</CardContent>
			</div>
			<Separator />
			<div className="space-y-4">
				<CardHeader>
					<CardTitle>Chọn phương thức thanh toán</CardTitle>
					<CardDescription>
						Thời hạn để xác nhận thanh toán vé là 15 phút. Vé sẽ được tự động
						hủy trong trường hợp không thanh toán đúng hạn.
					</CardDescription>
				</CardHeader>
				<CardContent className="space-y-2">
					<Button
						variant="outline"
						className="w-full py-4 px-4 h-max gap-4"
						onClick={() => {
							setLoading(true);
							onRequestPayment?.();
							setLoading(false);
						}}
						disabled={loading}
					>
						<WalletIcon />
						<div className="flex flex-col flex-1">
							<FieldTitle>Chuyển khoản</FieldTitle>
							<FieldDescription>Tới phần thanh toán</FieldDescription>
						</div>
						{loading ? <Loader2 className="animate-spin" /> : <ChevronRight />}
					</Button>
					<Button
						variant="outline"
						className="w-full py-4 px-4 h-max gap-4"
						onClick={async () => {
							setLoading(true);
							await onComplete?.();
							setLoading(false);
						}}
						disabled={loading}
					>
						<DollarSignIcon />
						<div className="flex flex-col flex-1">
							<FieldTitle>Tiền mặt</FieldTitle>
							<FieldDescription>Thanh toán tại sự kiện</FieldDescription>
						</div>
						{loading ? <Loader2 className="animate-spin" /> : <ChevronRight />}
					</Button>
				</CardContent>
			</div>
		</Card>
	);
}
