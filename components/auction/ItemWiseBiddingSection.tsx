"use client";

import React from "react";
import { Plus, Trash2 } from "lucide-react";
import { useTranslation } from "@/i18n/i18n-context";
import { AuctionFormData, ItemWiseBid } from "@/types/auction-types";

interface ItemWiseBiddingSectionProps {
  formData: AuctionFormData;
  setFormData: React.Dispatch<React.SetStateAction<AuctionFormData>>;
  mode?: "format" | "table" | "all";
}

const ItemWiseBiddingSection: React.FC<ItemWiseBiddingSectionProps> = ({
  formData,
  setFormData,
  mode = "all",
}) => {
  const { t } = useTranslation();

  const handleAddItem = () => {
    setFormData((prev) => ({
      ...prev,
      itemWiseBids: [
        ...(prev.itemWiseBids || []),
        {
          id: crypto.randomUUID(),
          item: "",
          description: "",
          unit: "",
          quantity: 1,
          targetPrice: 0,
        },
      ],
    }));
  };

  const handleRemoveItem = (index: number) => {
    setFormData((prev) => {
      const newBids = [...(prev.itemWiseBids || [])];
      newBids.splice(index, 1);
      return { ...prev, itemWiseBids: newBids };
    });
  };

  const handleBidChange = (
    index: number,
    field: keyof ItemWiseBid,
    value: any
  ) => {
    setFormData((prev) => {
      const newBids = [...(prev.itemWiseBids || [])];
      newBids[index] = { ...newBids[index], [field]: value };
      return { ...prev, itemWiseBids: newBids };
    });
  };

  // if (formData.auctionSubType !== "sealed") return null;

  return (
    <>
      {/* Select Bidding Format */}
      {(mode === "all" || mode === "format") && (
      <div className="w-full mx-auto p-6 pt-0">
        <p className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-4 pl-2">
          Select Bidding Format
        </p>
        <div className="card p-5 gap-5 bg-gray-50 flex items-center space-x-6">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="bidding_format"
              value={1}
              checked={formData.bidding_format === 1}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  bidding_format: Number(e.target.value),
                }))
              }
              className="form-radio text-corporate-500 focus:ring-corporate-500 h-4 w-4"
            />
            <span className="text-gray-700 dark:text-gray-300">
              Single price bid
            </span>
          </label>

          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="bidding_format"
              value={2}
              checked={formData.bidding_format === 2}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  bidding_format: Number(e.target.value),
                  // Initialize with 1 empty row if not already present
                  itemWiseBids: prev.itemWiseBids?.length
                    ? prev.itemWiseBids
                    : [
                        {
                          id: crypto.randomUUID(),
                          item: "",
                          description: "",
                          unit: "",
                          quantity: 1,
                          targetPrice: 0,
                        },
                      ],
                }))
              }
              className="form-radio text-corporate-500 focus:ring-corporate-500 h-4 w-4"
            />
            <span className="text-gray-700 dark:text-gray-300">
              Item wise bid
            </span>
          </label>
        </div>
      </div>
      )}

      {/* Item Wise Bidding Table */}
      {(mode === "all" || mode === "table") && formData.bidding_format === 2 && (
        <div className="w-full mx-auto p-6 pt-0">
          <div className="space-y-4">
            <div className="flex justify-between items-center pl-2 mb-4">
              <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                Item Pricing Details
              </p>
              <button
                type="button"
                onClick={handleAddItem}
                className="flex items-center text-sm font-medium text-corporate-600 hover:text-corporate-700 dark:text-corporate-400"
                title="Add item"
              >
                <Plus className="h-5 w-5 mr-1" />
                Add Item
              </button>
            </div>
            <div className="card p-5 bg-gray-50 overflow-x-auto w-full">
              <table className="w-full text-left text-sm text-gray-700 dark:text-gray-300">
                <thead className="bg-gray-100 dark:bg-gray-800 uppercase text-xs">
                  <tr>
                    <th className="px-4 py-2">Item</th>
                    <th className="px-4 py-2">Description</th>
                    <th className="px-4 py-2">Unit</th>
                    <th className="px-4 py-2">Quantity</th>
                    <th className="px-4 py-2">Target Price</th>
                    <th className="px-4 py-2 text-center w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {formData.itemWiseBids?.map((bid, index) => (
                    <tr key={bid.id} className="border-b dark:border-gray-700">
                      <td className="px-2 py-2">
                        <input
                          type="text"
                          className="form-input w-full p-2"
                          placeholder="Item name"
                          value={bid.item}
                          onChange={(e) =>
                            handleBidChange(index, "item", e.target.value)
                          }
                        />
                      </td>
                      <td className="px-2 py-2">
                        <input
                          type="text"
                          className="form-input w-full p-2"
                          placeholder="Description"
                          value={bid.description}
                          onChange={(e) =>
                            handleBidChange(index, "description", e.target.value)
                          }
                        />
                      </td>
                      <td className="px-2 py-2">
                        <input
                          type="text"
                          className="form-input w-full p-2"
                          placeholder="Unit"
                          value={bid.unit}
                          onChange={(e) =>
                            handleBidChange(index, "unit", e.target.value)
                          }
                        />
                      </td>
                      <td className="px-2 py-2 w-24">
                        <input
                          type="number"
                          min="1"
                          className="form-input w-full p-2"
                          value={bid.quantity}
                          onChange={(e) =>
                            handleBidChange(
                              index,
                              "quantity",
                              Number(e.target.value) || 0
                            )
                          }
                        />
                      </td>
                      <td className="px-2 py-2 w-32">
                        <input
                          type="number"
                          min="0"
                          className="form-input w-full p-2"
                          value={bid.targetPrice}
                          onChange={(e) =>
                            handleBidChange(
                              index,
                              "targetPrice",
                              Number(e.target.value) || 0
                            )
                          }
                        />
                      </td>
                      <td className="px-2 py-2 flex items-center justify-center pt-4">
                        {(formData.itemWiseBids?.length || 0) > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(index)}
                            className="text-red-500 hover:text-red-600 p-1"
                            title="Remove item"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ItemWiseBiddingSection;
