
import React from 'react';
import { motion } from 'framer-motion';
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { shakeVariants } from '@/lib/animations';

interface ProductInfoFormProps {
    description: string;
    setDescription: React.Dispatch<React.SetStateAction<string>>;
    productCategory: string;
    setProductCategory: React.Dispatch<React.SetStateAction<string>>;
    productType: "B2C" | "B2B" | "Teams" | "All" | "";
    setProductType: React.Dispatch<React.SetStateAction<"B2C" | "B2B" | "Teams" | "All" | "">>;
    error: string | null;
    isLoading: boolean;
    showResults: boolean;
}

const ProductInfoForm: React.FC<ProductInfoFormProps> = ({
    description,
    setDescription,
    productCategory,
    setProductCategory,
    productType,
    setProductType,
    error,
    isLoading,
    showResults
}) => {
    const MIN_WORDS = 80;
    const wordCount = description.trim() === '' ? 0 : description.trim().split(/\s+/).length;

    return (
        <>
            <motion.div animate={error === 'description' ? 'show' : 'hidden'} variants={shakeVariants}>
                <Textarea
                    placeholder="Describe your product in at least 80 words (target audience, features, benefits)..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="bg-white/5 border-white/20 text-white placeholder:text-gray-400 px-5 py-4 rounded-lg text-base focus-visible:ring-1 focus-visible:ring-purple-500 h-auto"
                    disabled={isLoading || showResults}
                />
                <p className={`text-right text-sm mt-1 pr-1 ${wordCount < MIN_WORDS ? 'text-yellow-400' : 'text-green-400'}`}>
                    {wordCount}/{MIN_WORDS} words
                </p>
            </motion.div>

            <div className="flex w-full gap-4">
                <motion.div className="w-1/2" animate={error === 'category' ? 'show' : 'hidden'} variants={shakeVariants}>
                    <Label htmlFor="product-category" className="text-white font-normal text-left block mb-2">Product Category</Label>
                    <Input
                        id="product-category"
                        placeholder="e.g., SaaS, E-commerce"
                        value={productCategory}
                        onChange={(e) => setProductCategory(e.target.value)}
                        className="bg-white/5 border-white/20 text-white placeholder:text-gray-400 px-5 py-4 rounded-lg text-base focus-visible:ring-1 focus-visible:ring-purple-500 h-auto"
                        disabled={isLoading || showResults}
                    />
                </motion.div>
                <motion.div className="w-1/2 flex flex-col" animate={error === 'type' ? 'show' : 'hidden'} variants={shakeVariants}>
                    <Label className="text-white font-normal text-left block mb-2">Product Type</Label>
                    <div className="bg-white/5 border-white/20 text-white rounded-lg text-base h-full flex items-center justify-around px-2 py-2">
                        <RadioGroup value={productType} onValueChange={(value) => setProductType(value as any)} className="flex flex-wrap gap-x-3 justify-center" disabled={isLoading || showResults}>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="B2C" id="r-b2c" className="text-purple-500 border-white/50 data-[state=checked]:border-purple-500 focus:ring-purple-500" />
                                <Label htmlFor="r-b2c" className="font-normal cursor-pointer text-sm">B2C</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="B2B" id="r-b2b" className="text-purple-500 border-white/50 data-[state=checked]:border-purple-500 focus:ring-purple-500" />
                                <Label htmlFor="r-b2b" className="font-normal cursor-pointer text-sm">B2B</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Teams" id="r-teams" className="text-purple-500 border-white/50 data-[state=checked]:border-purple-500 focus:ring-purple-500" />
                                <Label htmlFor="r-teams" className="font-normal cursor-pointer text-sm">Teams</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="All" id="r-all" className="text-purple-500 border-white/50 data-[state=checked]:border-purple-500 focus:ring-purple-500" />
                                <Label htmlFor="r-all" className="font-normal cursor-pointer text-sm">All</Label>
                            </div>
                        </RadioGroup>
                    </div>
                </motion.div>
            </div>
        </>
    )
}

export default ProductInfoForm;
