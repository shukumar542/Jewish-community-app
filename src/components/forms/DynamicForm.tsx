import { eventCategories } from '@/constants/event-categories';
import { EventFormSchema } from '@/constants/form-schemas/types';
import tw from '@/lib/tw';
import { Ionicons } from '@expo/vector-icons';
import { useForm } from 'react-hook-form';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import DateField from './fields/DateField';
import ImageField from './fields/ImageField';
import LocationField from './fields/LocationField';
import TextField from './fields/TextField';
import TimeField from './fields/TimeField';

interface Props {
    schema: EventFormSchema;
    onSubmit: (data: any) => void;
    isLoading?: boolean;
}

export default function DynamicForm({ schema, onSubmit, isLoading }: Props) {
    const { control, handleSubmit, setValue } = useForm();

    const handleFormSubmit = async (formData: any) => {
        let lat = formData.lat;
        let long = formData.long;

        // Primary location field (address / venueAddress / shivaAddress)
        const locationField = schema.sections
            .flatMap((sec) => sec.fields)
            .find((f) => f.type === 'location' && !f.key.startsWith('bris'));
        const locationValue = locationField ? formData[locationField.key] : undefined;

        if ((lat === undefined || long === undefined) && locationValue) {
            try {
                const res = await fetch(
                    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
                        locationValue
                    )}&format=json&limit=1`,
                    {
                        headers: {
                            'User-Agent': 'CommunityCelebrationApp/1.0',
                        },
                    }
                );
                const data = await res.json();
                if (Array.isArray(data) && data.length > 0) {
                    lat = parseFloat(data[0].lat);
                    long = parseFloat(data[0].lon);
                }
            } catch (e) {
            }
        }

        const { eventTitle, ...restDetails } = formData;

        // Backend requires a non-empty eventTitle and an exact category name.
        const firstFilled = schema.sections
            .flatMap((sec) => sec.fields)
            .filter((f) => f.type === 'text')
            .map((f) => String(formData[f.key] ?? '').trim())
            .find(Boolean);
        const category =
            eventCategories.find((c) => c.key === schema.category)?.apiValue ?? schema.title;

        const payload: Record<string, any> = {
            category,
            eventTitle: (eventTitle && String(eventTitle).trim()) || firstFilled || schema.title,
            details: {
                ...restDetails,
                ...(lat !== undefined ? { lat } : {}),
                ...(long !== undefined ? { long } : {}),
            },
        };

        onSubmit(payload);
    };

    return (
        <View style={tw`gap-6`}>
            {schema.sections.map((section, idx) => (
                <View key={idx} style={tw`${section.title ? 'border border-gray-200 rounded-2xl p-4' : ''
                    } gap-3`}>
                    {section.title ? (
                        <View style={tw`border-b border-gray-200 pb-2 mb-2`}>
                            <Text style={tw`text-base font-bold text-gray-900`}>{section.title}</Text>
                            {section.description && (
                                <Text style={tw`text-gray-400 text-xs mt-0.5`}>{section.description}</Text>
                            )}
                        </View>
                    ) : null}

                    {section.fields.map((field) => {
                        switch (field.type) {
                            case 'text':
                            case 'textarea':
                                return <TextField key={field.key} field={field} control={control} />;
                            case 'date':
                                return <DateField key={field.key} field={field} control={control} />;
                            case 'image':
                                return <ImageField key={field.key} field={field} control={control} />;
                            case 'location':
                                return (
                                    <LocationField
                                        key={field.key}
                                        field={field}
                                        control={control}
                                        setValue={setValue}
                                    />
                                );
                            case 'time':
                                return <TimeField key={field.key} field={field} control={control} />;
                            default:
                                return null;
                        }
                    })}
                </View>
            ))}

            <TouchableOpacity
                onPress={handleSubmit(handleFormSubmit)}
                disabled={isLoading}
                style={tw`bg-primary py-3 rounded-full items-center flex-row justify-center gap-2 ${
                    isLoading ? 'opacity-70' : ''
                }`}
            >
                {isLoading ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                    <>
                        <Text style={tw`text-white font-bold text-base`}>Review Submission</Text>
                        <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
                    </>
                )}
            </TouchableOpacity>
        </View>
    );
}