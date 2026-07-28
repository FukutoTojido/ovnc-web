import { Loader2 } from "lucide-react";
import { useQueryState } from "nuqs";
import { useState } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardFooter } from "~/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "~/components/ui/dialog";
import {
	Field,
	FieldContent,
	FieldDescription,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSeparator,
	FieldSet,
	FieldTitle,
} from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";
import type { TicketDataDto } from "~/dto/ticket.dto";
import { useCreateTicket, useGetTiers } from "~/services/ticket";
import { priceFormatter } from "~/utils";

type InformationProps = {
	onComplete?: () => void;
};

export type InformationForm = Pick<
	TicketDataDto,
	"name" | "contact" | "email" | "ticketTier"
>;

export default function Form({ onComplete }: InformationProps) {
	const [id, setId] = useQueryState("id");
	const [open, setOpen] = useState(false);

	const { data: tiers, isLoading: isTiersLoading } = useGetTiers();
	const { mutateAsync, isPending: isTicketSubmitting } = useCreateTicket();

	const { register, handleSubmit, formState, trigger } =
		useFormContext<InformationForm>();
	const ticketTier = useWatch<InformationForm>({ name: "ticketTier" });

	const createTicket = async (formData: InformationForm) => {
		console.log(formData);

		// Do we even need ticket edit?
		if (!id) {
			await mutateAsync();
			setId("727wysi");
		} else {
			await mutateAsync();
		}

		onComplete?.();
		setOpen(false);
	};

	return (
		<form
			id="ticket-info"
			className="w-full"
			onSubmit={handleSubmit(createTicket)}
		>
			<Card className="w-full">
				<CardContent className="space-y-4">
					<FieldSet>
						<FieldLegend>1. Chọn Tier vé</FieldLegend>
						<Controller
							name="ticketTier"
							rules={{
								required: true,
							}}
							render={({
								field: { onChange, name, value },
								fieldState: { invalid },
							}) => (
								<RadioGroup name={name} onChange={onChange} value={value}>
									{isTiersLoading && (
										<Loader2 className="animate-spin text-center mx-auto" />
									)}
									{tiers?.map(({ name, description, price, id, available }) => (
										<FieldLabel
											key={id}
											htmlFor={id}
											className="cursor-pointer has-disabled:cursor-not-allowed has-disabled:opacity-50"
										>
											<Field orientation="horizontal" data-invalid={invalid}>
												<FieldContent>
													<FieldTitle>
														{name} ({priceFormatter.format(price)})
													</FieldTitle>
													<FieldDescription>{description}</FieldDescription>
												</FieldContent>
												<div className="w-auto">
													Còn {available} vé
												</div>
												<RadioGroupItem
													value={id}
													id={id}
													hidden
													disabled={!available}
													aria-invalid={invalid}
												/>
											</Field>
										</FieldLabel>
									))}
								</RadioGroup>
							)}
						/>
						{ticketTier && (
							<>
								<FieldSeparator className="my-4" />
								<FieldLegend>2. Thông tin mua vé</FieldLegend>
								<FieldGroup>
									<Field>
										<FieldLabel>
											Tên<span className="text-red-500">*</span>
										</FieldLabel>
										<Input {...register("name", { required: true })} />
									</Field>
									<Field>
										<FieldLabel>
											Email nhận vé<span className="text-red-500">*</span>
										</FieldLabel>
										<Input
											{...register("email", { required: true })}
											placeholder="e.g. ovnc@try-z.net"
										/>
									</Field>
									<Field>
										<FieldLabel>Thông tin liên lạc</FieldLabel>
										<Input
											{...register("contact")}
											placeholder="Discord, Facebook hoặc SĐT"
										/>
									</Field>
								</FieldGroup>
							</>
						)}
					</FieldSet>
				</CardContent>
				{ticketTier && (
					<CardFooter>
						<Button
							className="w-full"
							type="button"
							disabled={isTiersLoading || isTicketSubmitting}
							onClick={async () => {
								await trigger(undefined, { shouldFocus: true });
								const errors = Object.keys(formState.errors).length;

								if (errors) return;
								setOpen(true);
							}}
						>
							{isTicketSubmitting && <Loader2 className="animate-spin" />} Thanh
							toán
						</Button>
						<Dialog open={open} onOpenChange={setOpen}>
							<DialogContent showCloseButton={false}>
								<DialogHeader>
									<DialogTitle>Xác nhận tới phần thanh toán?</DialogTitle>
									<DialogDescription>
										Thông tin của bạn, bao gồm cả hạng vé sẽ không thể được thay
										đổi một khi đã ấn xác nhận.
									</DialogDescription>
								</DialogHeader>
								<DialogFooter>
									<Button
										type="submit"
										form="ticket-info"
										disabled={isTiersLoading || isTicketSubmitting}
									>
										{isTicketSubmitting && <Loader2 className="animate-spin" />}{" "}
										Xác nhận
									</Button>
									<Button
										type="button"
										variant="outline"
										onClick={() => setOpen(false)}
									>
										Hủy
									</Button>
								</DialogFooter>
							</DialogContent>
						</Dialog>
					</CardFooter>
				)}
			</Card>
		</form>
	);
}
