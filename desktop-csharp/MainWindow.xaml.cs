using System.Diagnostics;
using System.Windows;

namespace Vibeko.Desktop;

public partial class MainWindow : Window
{
    public MainWindow() => InitializeComponent();

    private void OpenWeb_Click(object sender, RoutedEventArgs e)
    {
        Process.Start(new ProcessStartInfo("https://github.com/smerk3r/VibekoMessennger") { UseShellExecute = true });
    }
}