import { z } from 'zod';
export declare const timeSlotSchema: z.ZodObject<{
    day: z.ZodEnum<["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"]>;
    startHour: z.ZodString;
    endHour: z.ZodString;
    spaceUsed: z.ZodString;
    spaceId: z.ZodNumber;
    reservation: z.ZodObject<{
        name: z.ZodString;
        startHour: z.ZodString;
        endHour: z.ZodString;
        capacity: z.ZodNumber;
        allowOutsiders: z.ZodBoolean;
        description: z.ZodOptional<z.ZodString>;
        spaceId: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        name: string;
        capacity: number;
        startHour: string;
        endHour: string;
        allowOutsiders: boolean;
        spaceId: number;
        description?: string | undefined;
    }, {
        name: string;
        capacity: number;
        startHour: string;
        endHour: string;
        allowOutsiders: boolean;
        spaceId: number;
        description?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    reservation: {
        name: string;
        capacity: number;
        startHour: string;
        endHour: string;
        allowOutsiders: boolean;
        spaceId: number;
        description?: string | undefined;
    };
    startHour: string;
    endHour: string;
    spaceId: number;
    day: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
    spaceUsed: string;
}, {
    reservation: {
        name: string;
        capacity: number;
        startHour: string;
        endHour: string;
        allowOutsiders: boolean;
        spaceId: number;
        description?: string | undefined;
    };
    startHour: string;
    endHour: string;
    spaceId: number;
    day: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
    spaceUsed: string;
}>;
export declare const coursePricingSchema: z.ZodObject<{
    numberDays: z.ZodNumber;
    inscriptionPriceMember: z.ZodString;
    inscriptionPriceGuest: z.ZodString;
    isActive: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    isActive: boolean;
    numberDays: number;
    inscriptionPriceMember: string;
    inscriptionPriceGuest: string;
}, {
    numberDays: number;
    inscriptionPriceMember: string;
    inscriptionPriceGuest: string;
    isActive?: boolean | undefined;
}>;
export declare const createCourseWithTimeSlotsSchema: z.ZodObject<{
    academyCourse: z.ZodObject<{
        name: z.ZodString;
        startDate: z.ZodString;
        endDate: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        academyId: z.ZodNumber;
        capacity: z.ZodNumber;
        allowOutsiders: z.ZodBoolean;
        isActive: z.ZodDefault<z.ZodBoolean>;
        courseType: z.ZodEnum<["FIXED", "FLEXIBLE"]>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        isActive: boolean;
        startDate: string;
        endDate: string;
        capacity: number;
        allowOutsiders: boolean;
        courseType: "FIXED" | "FLEXIBLE";
        academyId: number;
        description?: string | undefined;
    }, {
        name: string;
        startDate: string;
        endDate: string;
        capacity: number;
        allowOutsiders: boolean;
        courseType: "FIXED" | "FLEXIBLE";
        academyId: number;
        isActive?: boolean | undefined;
        description?: string | undefined;
    }>;
    timeSlots: z.ZodArray<z.ZodObject<{
        day: z.ZodEnum<["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"]>;
        startHour: z.ZodString;
        endHour: z.ZodString;
        spaceUsed: z.ZodString;
        spaceId: z.ZodNumber;
        reservation: z.ZodObject<{
            name: z.ZodString;
            startHour: z.ZodString;
            endHour: z.ZodString;
            capacity: z.ZodNumber;
            allowOutsiders: z.ZodBoolean;
            description: z.ZodOptional<z.ZodString>;
            spaceId: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            name: string;
            capacity: number;
            startHour: string;
            endHour: string;
            allowOutsiders: boolean;
            spaceId: number;
            description?: string | undefined;
        }, {
            name: string;
            capacity: number;
            startHour: string;
            endHour: string;
            allowOutsiders: boolean;
            spaceId: number;
            description?: string | undefined;
        }>;
    }, "strip", z.ZodTypeAny, {
        reservation: {
            name: string;
            capacity: number;
            startHour: string;
            endHour: string;
            allowOutsiders: boolean;
            spaceId: number;
            description?: string | undefined;
        };
        startHour: string;
        endHour: string;
        spaceId: number;
        day: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
        spaceUsed: string;
    }, {
        reservation: {
            name: string;
            capacity: number;
            startHour: string;
            endHour: string;
            allowOutsiders: boolean;
            spaceId: number;
            description?: string | undefined;
        };
        startHour: string;
        endHour: string;
        spaceId: number;
        day: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
        spaceUsed: string;
    }>, "many">;
    coursePricingList: z.ZodArray<z.ZodObject<{
        numberDays: z.ZodNumber;
        inscriptionPriceMember: z.ZodString;
        inscriptionPriceGuest: z.ZodString;
        isActive: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        isActive: boolean;
        numberDays: number;
        inscriptionPriceMember: string;
        inscriptionPriceGuest: string;
    }, {
        numberDays: number;
        inscriptionPriceMember: string;
        inscriptionPriceGuest: string;
        isActive?: boolean | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    academyCourse: {
        name: string;
        isActive: boolean;
        startDate: string;
        endDate: string;
        capacity: number;
        allowOutsiders: boolean;
        courseType: "FIXED" | "FLEXIBLE";
        academyId: number;
        description?: string | undefined;
    };
    timeSlots: {
        reservation: {
            name: string;
            capacity: number;
            startHour: string;
            endHour: string;
            allowOutsiders: boolean;
            spaceId: number;
            description?: string | undefined;
        };
        startHour: string;
        endHour: string;
        spaceId: number;
        day: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
        spaceUsed: string;
    }[];
    coursePricingList: {
        isActive: boolean;
        numberDays: number;
        inscriptionPriceMember: string;
        inscriptionPriceGuest: string;
    }[];
}, {
    academyCourse: {
        name: string;
        startDate: string;
        endDate: string;
        capacity: number;
        allowOutsiders: boolean;
        courseType: "FIXED" | "FLEXIBLE";
        academyId: number;
        isActive?: boolean | undefined;
        description?: string | undefined;
    };
    timeSlots: {
        reservation: {
            name: string;
            capacity: number;
            startHour: string;
            endHour: string;
            allowOutsiders: boolean;
            spaceId: number;
            description?: string | undefined;
        };
        startHour: string;
        endHour: string;
        spaceId: number;
        day: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
        spaceUsed: string;
    }[];
    coursePricingList: {
        numberDays: number;
        inscriptionPriceMember: string;
        inscriptionPriceGuest: string;
        isActive?: boolean | undefined;
    }[];
}>;
