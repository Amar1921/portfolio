import {Typography} from "@mui/material";
import {isHtmlContent, isMarkdown} from "@/fonctions/index.js";
import DOMPurify from "dompurify";

export const ProjectModal = (description) => {
    // Dans ProjectModal, remplace la logique de détection
  //  const description = getDescriptionString().trim();
    const isMd = isMarkdown(description);
    const isHtml = isHtmlContent(description);

    const typographySx = {
        lineHeight: 1.7,
        fontSize: '1.05rem',
        color: 'text.primary',
        '& a': {
            color: 'primary.main',
            textDecoration: 'none',
            fontWeight: 'bold',
            '&:hover': {
                textDecoration: 'underline',
            }
        },
        '& strong': {
            color: 'primary.main',
        }
    };
    const modalStyles = {
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "90%",
        maxWidth: 800,
        maxHeight: "90vh",
        overflowY: "auto",
        bgcolor: "background.paper",
        boxShadow: theme.palette.mode === 'dark'
            ? '0 25px 100px rgba(0,0,0,0.5)'
            : '0 25px 100px rgba(0,0,0,0.3)',
        p: { xs: 2, sm: 4 },
        borderRadius: 4,
        border: theme.palette.mode === 'dark'
            ? '1px solid rgba(255,255,255,0.1)'
            : '1px solid rgba(255,255,255,0.2)',
        background: theme.palette.mode === 'dark'
            ? 'linear-gradient(145deg, #1e1e1e 0%, #2d2d2d 100%)'
            : 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
        '&:focus': {
            outline: 'none'
        }
    };


    return (
        // Dans le rendu de la description :
        <Box
            sx={{
                backgroundColor: theme.palette.mode === 'dark'
                    ? 'rgba(33, 150, 243, 0.08)'
                    : 'rgba(33, 150, 243, 0.05)',
                borderRadius: 3,
                p: 3,
                border: theme.palette.mode === 'dark'
                    ? '1px solid rgba(33, 150, 243, 0.2)'
                    : '1px solid rgba(33, 150, 243, 0.1)'
            }}
        >
            {isMd ? (
                <Typography component="div" sx={typographySx}>
                    <ReactMarkdown>{description}</ReactMarkdown>
                </Typography>
            ) : isHtml ? (
                <Typography
                    variant="body1"
                    sx={typographySx}
                    dangerouslySetInnerHTML={{
                        __html: DOMPurify.sanitize(description),
                    }}
                />
            ) : (
                <Typography variant="body1" sx={typographySx}>
                    {description}
                </Typography>
            )}
        </Box>
    );
}
