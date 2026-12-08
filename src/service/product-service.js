import { supabase as db } from "./supabase";

export async function getProductsByCategory() {
    const { data, error} = await db
        .from('category')
        .select('name, products:product(*)');

    if(error) {
        throw new Error(`Failed to load products: ${error.message}`);
    }
    
    return new Map((data ?? []).map((cat) => [cat.name, cat.products]));
}

export async function saveProduct(product) {
    const { data, error } = await db
        .from('product')
        .upsert(product)
        .select()
        .single();
    
    if(error) {
        throw new Error(`Failed to save product: ${error.message}`);
    }

    return data;
} 

export async function deleteProduct(product) {
    const { error } = await db
        .from('product')
        .delete()
        .eq('id', product.id);

    if (error) {
        throw new Error(`Failed to delete product: ${error.message}`);
    }

}

export async function getCategories() {
    const { data, error } = await db
        .from('category')
        .select();

    if (error) throw new Error(`Failed to load categories: ${error.message}`);

    return data;
}