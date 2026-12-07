import { useCallback } from "react";
import { useMatchRoute, useNavigate, useParams } from "@tanstack/react-router";
import type { MovementType, RecentMovement } from "@racional/api/movements";
import { useDepositEntry } from "@/modules/deposit/hooks/use-deposit-entry";
import { useDistributeDeposit } from "@/modules/movements/hooks/use-distribute-deposit";
import { useTransferEntry } from "@/modules/transfer/hooks/use-transfer-entry";
import { useWithdrawEntry } from "@/modules/withdraw/hooks/use-withdraw-entry";
import type { MovementsSearch } from "@/modules/movements/constants/movements";
import {
  ASSET_MOVEMENT_DETAIL_PATH,
  ASSET_MOVEMENT_EXIT_PATH,
  FAVORITE_MOVEMENT_DETAIL_PATH,
  FAVORITE_MOVEMENT_EXIT_PATH,
  MOVEMENT_DETAIL_EXIT_PATH,
  MOVEMENT_DETAIL_PATH,
  PORTFOLIO_MOVEMENT_DETAIL_PATH,
  PORTFOLIO_MOVEMENT_EXIT_PATH,
  POSITION_MOVEMENT_DETAIL_PATH,
  POSITION_MOVEMENT_EXIT_PATH,
} from "@/modules/movements/constants/movements";

export function useMovementNavigation() {
  const navigate = useNavigate();
  const { portfolioId, assetId } = useParams({ strict: false });
  const matchRoute = useMatchRoute();
  const inFavorites = Boolean(matchRoute({ to: FAVORITE_MOVEMENT_EXIT_PATH, fuzzy: true }));
  const inPositions = Boolean(matchRoute({ to: POSITION_MOVEMENT_EXIT_PATH, fuzzy: true }));

  const goToMovementDetail = useCallback(
    (movementId: string, type: MovementType) => {
      if (portfolioId) {
        return navigate({
          to: PORTFOLIO_MOVEMENT_DETAIL_PATH,
          params: { portfolioId, movementId },
          search: (previous) => ({ ...previous, type }),
          resetScroll: false,
        });
      }
      if (assetId && inFavorites) {
        return navigate({
          to: FAVORITE_MOVEMENT_DETAIL_PATH,
          params: { assetId, movementId },
          search: (previous) => ({ ...previous, type }),
          resetScroll: false,
        });
      }
      if (assetId && inPositions) {
        return navigate({
          to: POSITION_MOVEMENT_DETAIL_PATH,
          params: { assetId, movementId },
          search: (previous) => ({ ...previous, type }),
          resetScroll: false,
        });
      }
      if (assetId) {
        return navigate({
          to: ASSET_MOVEMENT_DETAIL_PATH,
          params: { assetId, movementId },
          search: (previous) => ({ ...previous, type }),
          resetScroll: false,
        });
      }
      return navigate({
        to: MOVEMENT_DETAIL_PATH,
        params: { movementId },
        search: (previous) => ({ ...previous, type }),
        resetScroll: false,
      });
    },
    [navigate, portfolioId, assetId, inFavorites, inPositions],
  );
  const distributeDeposit = useDistributeDeposit();
  const openMovement = useCallback(
    (movement: RecentMovement) =>
      movement.distribution === "pending"
        ? distributeDeposit(movement)
        : goToMovementDetail(movement.id, movement.type),
    [distributeDeposit, goToMovementDetail],
  );
  const goBack = useCallback(() => {
    if (portfolioId) {
      return navigate({
        to: PORTFOLIO_MOVEMENT_EXIT_PATH,
        params: { portfolioId },
        search: ({ created }) => ({ created }),
        replace: true,
        resetScroll: false,
      });
    }
    if (assetId && inFavorites) {
      return navigate({
        to: FAVORITE_MOVEMENT_EXIT_PATH,
        params: { assetId },
        search: ({ market }) => ({ market }),
        replace: true,
        resetScroll: false,
      });
    }
    if (assetId && inPositions) {
      return navigate({
        to: POSITION_MOVEMENT_EXIT_PATH,
        params: { assetId },
        search: ({ market }) => ({ market }),
        replace: true,
        resetScroll: false,
      });
    }
    if (assetId) {
      return navigate({
        to: ASSET_MOVEMENT_EXIT_PATH,
        params: { assetId },
        search: ({ market }) => ({ market }),
        replace: true,
        resetScroll: false,
      });
    }
    return navigate({
      to: MOVEMENT_DETAIL_EXIT_PATH,
      search: ({ categories, status, period, portfolio, asset }) => ({
        categories,
        status,
        period,
        portfolio,
        asset,
      }),
      replace: true,
      resetScroll: false,
    });
  }, [navigate, portfolioId, assetId, inFavorites, inPositions]);
  const goToDeposit = useDepositEntry();
  const goDeposit = useCallback(() => goToDeposit(), [goToDeposit]);
  const goToWithdraw = useWithdrawEntry();
  const goWithdraw = useCallback(() => goToWithdraw(), [goToWithdraw]);
  const goToTransfer = useTransferEntry();
  const goTransfer = useCallback(() => goToTransfer(), [goToTransfer]);
  const goToMovements = useCallback(
    (search: MovementsSearch) => navigate({ to: MOVEMENT_DETAIL_EXIT_PATH, search }),
    [navigate],
  );
  return {
    goToMovementDetail,
    openMovement,
    goBack,
    goDeposit,
    goWithdraw,
    goTransfer,
    goToMovements,
  };
}
