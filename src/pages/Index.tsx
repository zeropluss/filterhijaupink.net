
import { useState, useCallback, useEffect } from "react";
import { useDebounce } from "use-debounce";
import { DropzoneUploader } from "@/components/DropzoneUploader";
import { DuotoneCanvas } from "@/components/DuotoneCanvas";
import { ActionsBar } from "@/components/ActionsBar";
import { ReverseToggle } from "@/components/ReverseToggle";
import { ColorToggle } from "@/components/ColorToggle";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";

interface ProcessedImage {
  url: string;
  filename: string;
  dimensions: { width: number; height: number };
}

const Index = () => {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [processedImage, setProcessedImage] = useState<ProcessedImage | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isReversed, setIsReversed] = useState(false);
  const [useClassicColors, setUseClassicColors] = useState(false);
  
  // Debounce the controls to prevent excessive processing
  const [debouncedIsReversed] = useDebounce(isReversed, 200);
  const [debouncedUseClassicColors] = useDebounce(useClassicColors, 200);

  const handleFileSelect = useCallback((file: File) => {
    setError(null);
    // Revoke previous processed image URL before setting new file
    setProcessedImage(prev => {
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
      return null;
    });
    setOriginalFile(file);
    setIsProcessing(true);
  }, []);

  const handleReverseToggle = useCallback((checked: boolean) => {
    setIsReversed(checked);
  }, []);

  const handleColorToggle = useCallback((useClassic: boolean) => {
    setUseClassicColors(useClassic);
  }, []);

  const handleProcessingComplete = useCallback((url: string, dimensions: { width: number; height: number }) => {
    setProcessedImage(prev => {
      // Revoke previous URL before setting new one
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
      
      return originalFile ? {
        url,
        filename: originalFile.name,
        dimensions
      } : null;
    });
    setIsProcessing(false);
  }, [originalFile]);

  const handleProcessingError = useCallback((errorMessage: string) => {
    setError(errorMessage);
    setIsProcessing(false);
  }, []);

  const handleReset = useCallback(() => {
    setProcessedImage(prev => {
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
      return null;
    });
    setOriginalFile(null);
    setError(null);
    setIsProcessing(false);
    setIsReversed(false);
    setUseClassicColors(false);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      setProcessedImage(prev => {
        if (prev?.url) {
          URL.revokeObjectURL(prev.url);
        }
        return null;
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-surface pb-safe">
      <Navigation />
      <div className="container mx-auto px-4 py-4 sm:py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-4 sm:mb-6">
            Filterhijaupink
          </h1>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground mb-4">
            Privacy-First Duotone Photo Editor
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto px-2 mb-4">
            Transform your photos with stunning <span className="text-primary font-semibold">pink and green duotone effects</span>. 
            Professional-quality results with complete privacy — your images never leave your device.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto mt-6 px-2">
            <div className="text-center">
              <div className="text-2xl mb-2">🔒</div>
              <p className="text-sm font-medium text-foreground">100% Private</p>
              <p className="text-xs text-muted-foreground">Browser-only processing</p>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-2">⚡</div>
              <p className="text-sm font-medium text-foreground">Instant Results</p>
              <p className="text-xs text-muted-foreground">Real-time preview</p>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-2">♿</div>
              <p className="text-sm font-medium text-foreground">Accessible</p>
              <p className="text-xs text-muted-foreground">Color-blind friendly</p>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="space-y-4 sm:space-y-8 pb-20 sm:pb-8">
          {!originalFile && !processedImage && (
            <Card className="p-4 sm:p-8 shadow-card mx-2 sm:mx-0">
              <DropzoneUploader onFileSelect={handleFileSelect} />
            </Card>
          )}

          {error && (
            <Card className="p-4 sm:p-6 border-destructive bg-destructive/5 mx-2 sm:mx-0">
              <div className="text-center">
                <p className="text-destructive font-medium mb-4">{error}</p>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors min-h-[44px]"
                >
                  Try Again
                </button>
              </div>
            </Card>
          )}

          {originalFile && (
            <>
              <Card className="p-4 sm:p-6 shadow-card mx-2 sm:mx-0">
                <DuotoneCanvas
                  file={originalFile}
                  onProcessingComplete={handleProcessingComplete}
                  onProcessingError={handleProcessingError}
                  isProcessing={isProcessing}
                  isReversed={debouncedIsReversed}
                  useClassicColors={debouncedUseClassicColors}
                />
              </Card>
              
              {/* Controls - Mobile optimized */}
              <Card className="p-4 sm:p-6 shadow-card mx-2 sm:mx-0">
                <div className="space-y-4">
                  <ColorToggle
                    useClassicColors={useClassicColors}
                    onToggle={handleColorToggle}
                    disabled={isProcessing}
                  />
                  <ReverseToggle
                    checked={isReversed}
                    onCheckedChange={handleReverseToggle}
                    disabled={isProcessing}
                  />
                </div>
              </Card>
            </>
          )}
        </main>

        {/* How It Works Section */}
        {!originalFile && (
          <Card className="p-8 shadow-card mx-2 sm:mx-0 mt-8">
            <h3 className="text-2xl font-bold text-primary text-center mb-8">How It Works</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold text-xl">1</span>
                </div>
                <h4 className="font-semibold mb-2">Upload Your Photo</h4>
                <p className="text-sm text-muted-foreground">
                  Drag and drop or click to upload your image. Supports JPG, PNG, and WebP formats up to 10MB.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold text-xl">2</span>
                </div>
                <h4 className="font-semibold mb-2">Customize Effects</h4>
                <p className="text-sm text-muted-foreground">
                  Toggle between classic and color-blind friendly modes. Reverse colors for different artistic effects.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold text-xl">3</span>
                </div>
                <h4 className="font-semibold mb-2">Download Result</h4>
                <p className="text-sm text-muted-foreground">
                  Get your transformed image instantly. High-quality output with no watermarks or restrictions.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Features Section */}
        <Card className="p-8 shadow-card mx-2 sm:mx-0 mt-8">
          <h3 className="text-2xl font-bold text-primary text-center mb-8">Why Choose Filterhijaupink?</h3>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3 flex items-center">
                <span className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mr-3">
                  <span className="text-green-600 text-sm">✓</span>
                </span>
                Complete Privacy Protection
              </h4>
              <p className="text-sm text-muted-foreground pl-9">
                Your photos are processed entirely in your browser using advanced JavaScript algorithms. No uploads, no cloud processing, no data collection.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3 flex items-center">
                <span className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mr-3">
                  <span className="text-green-600 text-sm">✓</span>
                </span>
                Professional Quality Results
              </h4>
              <p className="text-sm text-muted-foreground pl-9">
                Our algorithms produce high-quality duotone effects that rival expensive desktop software, with real-time preview and fine-tuning controls.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3 flex items-center">
                <span className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mr-3">
                  <span className="text-green-600 text-sm">✓</span>
                </span>
                Accessibility First
              </h4>
              <p className="text-sm text-muted-foreground pl-9">
                Designed with accessibility in mind, featuring color-blind friendly options and high contrast modes for users with visual impairments.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3 flex items-center">
                <span className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mr-3">
                  <span className="text-green-600 text-sm">✓</span>
                </span>
                Free Forever
              </h4>
              <p className="text-sm text-muted-foreground pl-9">
                No subscriptions, no premium features, no watermarks. All functionality is completely free and will remain so forever.
              </p>
            </div>
          </div>
        </Card>

        {/* FAQ Section */}
        <Card className="p-8 shadow-card mx-2 sm:mx-0 mt-8">
          <h3 className="text-2xl font-bold text-primary text-center mb-8">Frequently Asked Questions</h3>
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold mb-2">Is my data really safe?</h4>
              <p className="text-sm text-muted-foreground">
                Absolutely. All image processing happens entirely within your web browser using client-side JavaScript. Your photos never leave your device, never get uploaded to our servers, and we never see or store any of your images.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">What image formats are supported?</h4>
              <p className="text-sm text-muted-foreground">
                We support JPG, PNG, and WebP image formats. Maximum file size is 10MB. For best results, use high-contrast images with clear subjects.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Can I use this on mobile devices?</h4>
              <p className="text-sm text-muted-foreground">
                Yes! Our tool is fully responsive and optimized for mobile devices. Upload photos from your phone's camera or gallery and edit them with the same professional quality.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">What's the difference between classic and color-blind friendly modes?</h4>
              <p className="text-sm text-muted-foreground">
                Classic mode uses the traditional pink and green duotone combination. Color-blind friendly mode uses adjusted colors with better contrast that are more accessible to users with color vision deficiencies.
              </p>
            </div>
          </div>
        </Card>

        {/* Footer */}
        <footer className="text-center mt-12 sm:mt-16 pt-8 border-t border-border px-2">
          <div className="mb-6">
            <h4 className="font-semibold mb-4">Explore More</h4>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <a href="/blog" className="text-primary hover:text-primary/80">Photography Tips</a>
              <a href="/about" className="text-primary hover:text-primary/80">About Us</a>
              <a href="/contact" className="text-primary hover:text-primary/80">Get Support</a>
              <a href="/privacy" className="text-primary hover:text-primary/80">Privacy Policy</a>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-2">
            All processing happens locally in your browser. Your photos never leave your device.
          </p>
          <p className="text-xs text-muted-foreground/70">
            © 2025 Filterhijaupink. Developed by{" "}
            <a 
              href="https://instagram.com/marjono__" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors underline"
            >
              marjono
            </a>
          </p>
        <p className="text-xs text-muted-foreground mt-2">
          <a
            href="https://crystalupscaler.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline hover:text-primary/80"
          >
            CrystalUpscaler
          </a>
        </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
        
        {/* Mobile spacer to prevent sticky download from covering footer */}
        <div className="h-20 sm:hidden" aria-hidden="true" />
      </div>

      {/* Sticky bottom bar for mobile */}
      {processedImage && (
        <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border pb-safe sm:hidden">
          <div className="p-4 pb-6">
            <ActionsBar
              processedImage={processedImage}
              onReset={handleReset}
              isMobile={true}
            />
          </div>
        </div>
      )}

      {/* Desktop actions */}
      {processedImage && (
        <div className="hidden sm:block">
          <ActionsBar
            processedImage={processedImage}
            onReset={handleReset}
            isMobile={false}
          />
        </div>
      )}
    </div>
  );
};

export default Index;
