'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Save } from 'lucide-react';

export default function AdvertisingPage() {
    const [adCode, setAdCode] = useState('');
    const { toast } = useToast();

    const handleSave = () => {
        // In a real app, this would be saved to a database.
        // For this demo, we'll just show a toast.
        console.log('Saving ad code:', adCode);
        toast({
            title: 'Advertising Code Saved',
            description: 'Your ad code has been saved successfully. It would be displayed on the site in a real application.',
        });
    };

  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">Manage Advertising</h1>
      <p className="text-muted-foreground">
        Place and manage ad codes for your website.
      </p>

      <div className="mt-8">
        <Card>
            <CardHeader>
                <CardTitle>Advertisement Slot 1 (Homepage)</CardTitle>
                <CardDescription>
                    Enter the ad code (e.g., from Google AdSense) to be displayed on the homepage.
                </CardDescription>
            </CardHeader>
          <CardContent className="space-y-4">
             <div>
                <Label htmlFor="ad-code-1">Ad Code</Label>
                <Textarea 
                    id="ad-code-1"
                    placeholder="<-- Paste your ad code here -->" 
                    className="mt-2 font-code"
                    rows={8}
                    value={adCode}
                    onChange={(e) => setAdCode(e.target.value)}
                />
             </div>
             <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Save Ad Code
             </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
