import { createActor } from "@/backend";
import type { SignupResult } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useWaitlistCount() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<bigint>({
    queryKey: ["waitlistCount"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getWaitlistCount();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useJoinWaitlist() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<SignupResult, Error, string>({
    mutationFn: async (email: string) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.joinWaitlist(email);
    },
    onSuccess: (result) => {
      if (result.__kind__ === "ok") {
        queryClient.invalidateQueries({ queryKey: ["waitlistCount"] });
      }
    },
  });
}
