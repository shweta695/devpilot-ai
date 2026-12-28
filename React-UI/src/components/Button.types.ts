export type MyButtonProps =  {
    title: string;
    type?: "button" | "submit" | "reset";
    onClick? : () => void;
    disabled? : boolean;
    className?: string;
};