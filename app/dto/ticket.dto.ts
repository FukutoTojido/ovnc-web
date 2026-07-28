export type TicketTierDto = {
	id: string;
	name: string;
	description: string;
	price: number;
	capacity: number;
	available: number;
};

export enum TicketStatus {
	PENDING = "pending",
	ONSITE = "onsite",
	COMPLETED = "completed",
	CANCELED = "canceled"
}

export type TicketDataDto = {
	id: string;
	name: string;
	email: string;
	contact?: string;
	ticketTier: string;
	status: TicketStatus;
};
