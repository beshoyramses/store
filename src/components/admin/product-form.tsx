'use client';

import { productDefaultValues } from '@/lib/constants';
import { insertProductSchema, updateProductSchema } from '@/lib/validators';
import { Product } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { ControllerRenderProps, SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form';
import slugify from 'slugify';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { createProduct, updateProduct } from '@/lib/actions/product.actions';
import { UploadButton } from '@/lib/uploadthing';
import { Card, CardContent } from '../ui/card';
import Image from 'next/image';
import { Checkbox } from '../ui/checkbox';
import { toast } from 'sonner';

const ProductForm = ({
  type,
  product,
  productId,
}: {
  type: 'Create' | 'Update';
  product?: Product;
  productId?: string;
}) => {
  const router = useRouter();

  const form = useForm<z.infer<typeof insertProductSchema>>({
    resolver:
      type === 'Update'
        ? zodResolver(updateProductSchema)
        : zodResolver(insertProductSchema),
    defaultValues:
      product && type === 'Update' ? product : productDefaultValues,
  });

  const onSubmit: SubmitHandler<z.infer<typeof insertProductSchema>> = async (
    values
  ) => {
    try {
      // On Create
      if (type === 'Create') {
        const res = await createProduct(values);

        if (!res.success) {
          toast.error(res.message);
        } else {
          toast.success(res.message);
          router.push('/admin/products');
        }
      }

      // On Update
      if (type === 'Update') {
        if (!productId) {
          router.push('/admin/products');
          return;
        } 

        const res = await updateProduct({ ...values, id: productId });

        if (!res.success) {
          toast.error(res.message);
        } else {
          toast.success(res.message);
          router.push('/admin/products');
        }
      }
    } catch (error) {
      toast.error('An unexpected error occurred');
    }
  };

  const images = form.watch('images');
  const isFeatured = form.watch('isFeatured');
  const banner = form.watch('banner');

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className='space-y-8'
      >
        <div className='flex flex-col md:flex-row gap-5'>
          {/* Name */}
          <FormField
            control={form.control}
            name='name'
            render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder='Enter product name' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Slug */}
          <FormField
            control={form.control}
            name='slug'
            render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>Slug</FormLabel>
                <FormControl>
                  <div className='flex gap-2'>
                    <Input placeholder='Enter slug' {...field} />
                    <Button
                      type='button'
                      className='bg-gray-500 hover:bg-gray-600 text-white'
                      onClick={() => {
                        const name = form.getValues('name');
                        if (name) {
                          form.setValue(
                            'slug',
                            slugify(name, { lower: true, strict: true })
                          );
                        }
                      }}
                    >
                      Generate
                    </Button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className='flex flex-col md:flex-row gap-5'>
          {/* Category */}
          <FormField
            control={form.control}
            name='category'
            render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>Category</FormLabel>
                <FormControl>
                  <Input placeholder='Enter category' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Brand */}
          <FormField
            control={form.control}
            name='brand'
            render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>Brand</FormLabel>
                <FormControl>
                  <Input placeholder='Enter brand' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className='flex flex-col md:flex-row gap-5'>
          {/* Price */}
          <FormField
            control={form.control}
            name='price'
            render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>Price</FormLabel>
                <FormControl>
                  <Input 
                    type='number'
                    placeholder='Enter product price' 
                    {...field} 
                    onChange={e => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Stock */}
          <FormField
            control={form.control}
            name='stock'
            render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>Stock</FormLabel>
                <FormControl>
                  <Input 
                    type='number'
                    placeholder='Enter stock' 
                    {...field} 
                    onChange={e => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        {/* Images Upload */}
        <div className='upload-field'>
          <FormField
            control={form.control}
            name='images'
            render={() => (
              <FormItem className='w-full'>
                <FormLabel>Images</FormLabel>
                <Card>
                  <CardContent className='space-y-4 py-4 min-h-48'>
                    <div className='flex flex-wrap gap-4'>
                      {images.map((image: string, index: number) => (
                        <div key={image} className='relative group'>
                          <Image
                            src={image}
                            alt='product image'
                            className='w-20 h-20 object-cover object-center rounded-sm'
                            width={100}
                            height={100}
                          />
                          <Button
                            type='button'
                            variant='destructive'
                            size='icon'
                            className='absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity'
                            onClick={() => {
                              const newImages = [...images];
                              newImages.splice(index, 1);
                              form.setValue('images', newImages);
                            }}
                          >
                            X
                          </Button>
                        </div>
                      ))}
                      <FormControl>
                        <UploadButton
                          endpoint='imageUploader'
                          onClientUploadComplete={(res) => {
                            if (res && res.length > 0) {
                              form.setValue('images', [
                                ...images,
                                res[0].url
                              ]);
                            }
                          }}
                          onUploadError={(error: Error) => {
                            toast.error(`Upload failed: ${error.message}`);
                          }}
                        />
                      </FormControl>
                    </div>
                  </CardContent>
                </Card>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        {/* Featured Product Section */}
        <div className='upload-field'>
          <FormLabel>Featured Product</FormLabel>
          <Card>
            <CardContent className='space-y-4 py-4'>
              <FormField
                control={form.control}
                name='isFeatured'
                render={({ field }) => (
                  <FormItem className='flex flex-row items-center space-x-3 space-y-0'>
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormLabel>Feature this product on homepage?</FormLabel>
                  </FormItem>
                )}
              />
              
              {isFeatured && (
                <div className='mt-4'>
                  <FormLabel>Banner Image</FormLabel>
                  {banner ? (
                    <div className='relative group'>
                      <Image
                        src={banner}
                        alt='banner image'
                        className='w-full h-48 object-cover object-center rounded-sm'
                        width={1920}
                        height={680}
                      />
                      <Button
                        type='button'
                        variant='destructive'
                        className='absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity'
                        onClick={() => form.setValue('banner', '')}
                      >
                        Remove Banner
                      </Button>
                    </div>
                  ) : (
                    <UploadButton
                      endpoint='imageUploader'
                      onClientUploadComplete={(res) => {
                        if (res && res.length > 0) {
                          form.setValue('banner', res[0].url);
                        }
                      }}
                      onUploadError={(error: Error) => {
                        toast.error(`Banner upload failed: ${error.message}`);
                      }}
                    />
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        
        {/* Description */}
        <div>
          <FormField
            control={form.control}
            name='description'
            render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder='Enter product description'
                    className='resize-none min-h-[150px]'
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <div>
          <Button
            type='submit'
            size='lg'
            disabled={form.formState.isSubmitting}
            className='w-full'
          >
            {form.formState.isSubmitting ? 'Submitting...' : `${type} Product`}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default ProductForm;