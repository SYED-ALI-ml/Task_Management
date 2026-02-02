import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const API_Base = 'http://localhost:3001';

async function fetchInternal(endpoint: string, options: RequestInit = {}) {
    const res = await fetch(`${API_Base}${endpoint}`, {
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {})
        },
        ...options
    });
    if (!res.ok) {
        throw new Error(`API Error: ${res.statusText}`);
    }
    if (res.status === 204) return null;
    return res.json();
}

export const api = {
    get: <T = any>(table: string): Promise<T[]> => fetchInternal(`/${table}`),
    getAll: <T = any>(table: string): Promise<T[]> => fetchInternal(`/${table}`),
    getById: <T = any>(table: string, id: string): Promise<T> => fetchInternal(`/${table}/${id}`),
    create: <T = any>(table: string, data: any): Promise<T> => fetchInternal(`/${table}`, {
        method: 'POST',
        body: JSON.stringify(data)
    }),
    update: async <T = any>(table: string, id: string, data: any): Promise<T> => {
        // Perform client-side merge to avoid data loss with the replace-only backend
        const existing = await fetchInternal(`/${table}/${id}`);
        const merged = { ...existing, ...data };
        return fetchInternal(`/${table}/${id}`, {
            method: 'PUT',
            body: JSON.stringify(merged)
        });
    },
    delete: <T = any>(table: string, id: string): Promise<void> => fetchInternal(`/${table}/${id}`, {
        method: 'DELETE'
    }),
    bulkCreate: <T = any>(table: string, data: any[]): Promise<T[]> => fetchInternal(`/${table}/bulk`, {
        method: 'POST',
        body: JSON.stringify(data)
    }),
    createNotification: <T = any>(data: any): Promise<T> => fetchInternal('/notifications', {
        method: 'POST',
        body: JSON.stringify(data)
    })
};

// Generic Hook Generator to save typing 20 hooks
export function useTable<T>(tableName: string) {
    const queryClient = useQueryClient();

    // Query
    const query = useQuery({
        queryKey: [tableName],
        queryFn: () => api.get(tableName)
    });

    // Mutations
    const createMutation = useMutation({
        mutationFn: (newItem: T) => api.create(tableName, newItem),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [tableName] });
        }
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: string, data: Partial<T> }) => api.update(tableName, id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [tableName] });
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => api.delete(tableName, id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [tableName] });
        }
    });

    return {
        data: query.data as T[] | undefined,
        isLoading: query.isLoading,
        error: query.error,
        add: createMutation.mutateAsync,
        update: updateMutation.mutateAsync,
        remove: deleteMutation.mutateAsync
    };
}
