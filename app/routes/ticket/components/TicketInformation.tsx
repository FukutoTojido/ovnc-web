import { Loader2 } from "lucide-react";
import { useWatch } from "react-hook-form";
import { CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Label } from "~/components/ui/label";
import { useGetTiers } from "~/services/ticket";
import type { InformationForm } from "./Form";

export default function TicketInformation() {
	const { name, ticketTier, contact, email } = useWatch<InformationForm>();

	const { data: tiers, isLoading: isTiersLoading } = useGetTiers();

	const currentTier = tiers?.find((tier) => tier.id === ticketTier);

	return (
		<div className="space-y-4 w-full">
			<CardHeader>
				<CardTitle className="space-x-4">
					<span>Thông tin vé</span>
				</CardTitle>
			</CardHeader>
			<CardContent className="space-y-4">
				<div className="space-y-1">
					<Label>Hạng vé</Label>
					<div className="text-primary">
						{isTiersLoading && <Loader2 className="animate-spin" />}
						{currentTier?.name ?? ""}
					</div>
				</div>
				<div className="space-y-1">
					<Label>Tên</Label>
					<div className="text-primary">{name}</div>
				</div>
				<div className="space-y-1">
					<Label>Email nhận vé</Label>
					<div className="text-primary">{email}</div>
				</div>
				{contact && (
					<div className="space-y-1">
						<Label>Thông tin liên lạc</Label>
						<div className="text-primary">{contact}</div>
					</div>
				)}
			</CardContent>
		</div>
	);
}
