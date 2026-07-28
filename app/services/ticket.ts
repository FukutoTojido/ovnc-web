import { useMutation, useQuery } from "@tanstack/react-query";
import { type TicketDataDto, TicketStatus, type TicketTierDto } from "~/dto/ticket.dto";

const MOCK_TIERS: TicketTierDto[] = [
	{
		id: "junior",
		name: "Junior",
		price: 15000,
		description: "Phần quà cơ bản",
		capacity: 1000,
		available: 10,
	},
	{
		id: "middle",
		name: "Middle",
		price: 36000,
		description: "Quà của các tier trước + khô gà",
		capacity: 1000,
		available: 10,
	},
	{
		id: "senior",
		name: "Senior",
		price: 67000,
		description: "Quà của các tier trước + bã mía",
		capacity: 1000,
		available: 0,
	},
	{
		id: "727",
		name: "727",
		price: 727000,
		description: "Bố mày là nhất",
		capacity: 1000,
		available: 10,
	},
];

const MOCK_TICKET_DATA: TicketDataDto = {
	id: "asdlkjvlks",
	name: "FukutoTojido",
	email: "lohoangkhoinguyen1812@gmail.com",
	contact: "@fukutotojido",
	ticketTier: "727",
	status: TicketStatus.PENDING
};

export const useGetTiers = () => {
	const query = useQuery<TicketTierDto[]>({
		queryKey: ["ticketTier"],
		queryFn: async () => {
			return await new Promise((res) => {
				setTimeout(() => {
					res(MOCK_TIERS);
				}, 1000);
			});
		},
	});

	return query;
};

export const useGetTicket = (id: string | null) => {
	const query = useQuery<TicketDataDto>({
		queryKey: ["ticket", id],
		enabled: Boolean(id),
		queryFn: async () => {
			return await new Promise((res) => {
				setTimeout(() => {
					res(MOCK_TICKET_DATA);
				}, 1000);
			});
		},
	});

	return query;
};

export const useCreateTicket = () => {
	const mutation = useMutation({
		mutationFn: async () => {
			return await new Promise((res) => {
				setTimeout(() => {
					res(null);
				}, 1000);
			});
		},
	});

	return mutation;
};

export const useConfirmTicket = (_: string | null) => {
	const mutation = useMutation({
		mutationFn: async () => {
			return await new Promise((res) => {
				setTimeout(() => {
					res(null);
				}, 1000);
			});
		},
	});

	return mutation;
}
