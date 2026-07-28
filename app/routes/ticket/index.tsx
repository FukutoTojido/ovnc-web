import { useQueryState } from "nuqs";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Card, CardTitle } from "~/components/ui/card";
import {
	Carousel,
	type CarouselApi,
	CarouselContent,
	CarouselItem,
} from "~/components/ui/carousel";
import { TicketStatus } from "~/dto/ticket.dto";
import { useConfirmTicket, useGetTicket } from "~/services/ticket";
import Complete from "./components/Complete";
import Form, { type InformationForm } from "./components/Form";
import PaymentMethod from "./components/PaymentMethod";

export function meta() {
	return [
		{ title: "New React Router App" },
		{ name: "description", content: "Welcome to React Router!" },
	];
}

export default function Ticket() {
	const [id] = useQueryState("id");
	const [api, setApi] = useState<CarouselApi>();

	const { data: ticketData } = useGetTicket(id);
	const { mutateAsync } = useConfirmTicket(id);

	const { name, email, contact, ticketTier } = ticketData ?? {
		name: "",
		email: "",
		contact: "",
		ticketTier: "",
	};

	const methods = useForm<InformationForm>({
		values: ticketData ?? {
			name,
			email,
			contact,
			ticketTier,
		},
	});

	useEffect(() => {
		if (!api || !ticketData) return;

		switch (ticketData.status) {
			case TicketStatus.PENDING: {
				api?.scrollTo(1);
				break;
			}
			case TicketStatus.ONSITE:
			case TicketStatus.CANCELED:
			case TicketStatus.COMPLETED: {
				api?.scrollTo(1);
				break;
			}
		}
	}, [ticketData, api]);

	return (
		<div className="w-screen h-screen bg-background flex items-start justify-center">
			<div className="p-1">
				<Card className="w-200 max-w-full min-h-100">
					<CardTitle></CardTitle>
				</Card>
			</div>
			<FormProvider {...methods}>
				<Carousel
					opts={{ watchDrag: false }}
					setApi={setApi}
					className="w-sm sm:w-lg max-w-full"
				>
					<CarouselContent className="-ml-6">
						<CarouselItem className="pl-6">
							<div className="p-1">
								<Form
									onComplete={() => {
										api?.scrollNext();
									}}
								/>
							</div>
						</CarouselItem>
						<CarouselItem className="pl-6">
							<div className="p-1">
								<PaymentMethod
									onComplete={async () => {
										await mutateAsync();
										api?.scrollNext();
									}}
									onRequestPayment={() => {
										api?.scrollNext();
									}}
								/>
							</div>
						</CarouselItem>
						<CarouselItem className="pl-6">
							<div className="p-1">
								<Complete data={ticketData}/>
							</div>
						</CarouselItem>
					</CarouselContent>
				</Carousel>
			</FormProvider>
		</div>
	);
}
